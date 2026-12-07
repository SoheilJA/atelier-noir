import assert from 'node:assert/strict'
import { access, readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const output = path.resolve('.output/public')
const failures = []
const check = (condition, message) => { if (!condition) failures.push(message) }
const decode = (value) => value.replace(/&(?:amp|quot|apos|lt|gt|#39);/g, (entity) => ({
    '&amp;': '&', '&quot;': '"', '&apos;': "'", '&#39;': "'", '&lt;': '<', '&gt;': '>',
})[entity])
const attributes = (tag) => Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)]
        .map((match) => [match[1], decode(match[2] ?? match[3])]),
)
async function htmlFiles(directory) {
    const entries = await readdir(directory, { withFileTypes: true })
    return (await Promise.all(entries.map((entry) => {
        const file = path.join(directory, entry.name)
        return entry.isDirectory() ? htmlFiles(file) : file.endsWith('.html') ? [file] : []
    }))).flat()
}

const sitemap = await readFile(path.join(output, 'sitemap.xml'), 'utf8')
const sitemapEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => ({
    url: decode(match[1].match(/<loc>(.*?)<\/loc>/)[1]),
    lastmod: match[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
}))
const origin = new URL(sitemapEntries[0].url).origin
if (process.env.NUXT_PUBLIC_SITE_URL) {
    assert.equal(origin, new URL(process.env.NUXT_PUBLIC_SITE_URL).origin, 'Sitemap must use the build site URL')
}
const robots = await readFile(path.join(output, 'robots.txt'), 'utf8')
check(robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'robots.txt must link to the absolute sitemap')
check(!/Disallow:\s*\/\S*/.test(robots), 'robots.txt must allow all content')
check(new Set(sitemapEntries.map((entry) => entry.url)).size === sitemapEntries.length, 'Duplicate sitemap URLs')
check(!sitemapEntries.some((entry) => /\/(200|404)(\.html)?$/.test(entry.url)), 'Fallback pages must not appear in the sitemap')

const seenTitles = new Set()
const seenDescriptions = new Set()
const expectedUrls = new Set()
const imagePaths = new Set()
let pages = 0
let schemas = 0
for (const file of await htmlFiles(output)) {
    const relative = path.relative(output, file).replaceAll('\\', '/')
    if (relative === '200.html') continue
    const isError = relative === '404.html'
    const route = `/${relative.replace(/(?:^|\/)index\.html$/, '').replace(/\.html$/, '')}`
    const html = await readFile(file, 'utf8')
    const prefix = `${route}: `
    const meta = Object.fromEntries([...html.matchAll(/<meta\b[^>]*>/g)].map((match) => {
        const attrs = attributes(match[0])
        return [attrs.name ?? attrs.property, attrs.content]
    }))
    const links = [...html.matchAll(/<link\b[^>]*>/g)].map((match) => attributes(match[0]))
    const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] ?? '')
    const canonical = links.filter((link) => link.rel === 'canonical')
    check((html.match(/<h1\b/g) ?? []).length === 1, `${prefix}expected one h1`)
    check(/<html\b[^>]*lang="en"/.test(html), `${prefix}missing English lang`)
    check(meta.viewport?.includes('width=device-width'), `${prefix}missing viewport`)
    check(Boolean(title), `${prefix}missing title`)
    check(!seenTitles.has(title), `${prefix}duplicate title`)
    seenTitles.add(title)
    check(meta.description?.length >= 140 && meta.description.length <= 160, `${prefix}description length ${meta.description?.length} (expected 140-160)`)
    check(!seenDescriptions.has(meta.description), `${prefix}duplicate description`)
    seenDescriptions.add(meta.description)
    check(canonical.length === 1, `${prefix}expected one canonical`)
    if (!isError) {
        const expected = `${origin}${route}`
        check(canonical[0]?.href === expected, `${prefix}incorrect canonical ${canonical[0]?.href}`)
        expectedUrls.add(expected)
        check(!meta.robots?.includes('noindex'), `${prefix}unexpected noindex`)
    } else {
        check(meta.robots?.includes('noindex'), `${prefix}error page must be noindex`)
    }
    for (const key of ['og:title', 'og:description', 'og:type', 'og:url', 'og:site_name', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt', 'og:locale', 'twitter:card', 'twitter:image', 'twitter:image:alt']) {
        check(Boolean(meta[key]), `${prefix}missing ${key}`)
    }
    check(meta['og:title'] === title, `${prefix}social title differs`)
    check(meta['og:url'] === canonical[0]?.href, `${prefix}social URL differs from canonical`)
    check(meta['og:image']?.startsWith(`${origin}/og/`) && meta['og:image']?.endsWith('.jpg'), `${prefix}social image must be self-hosted JPEG`)
    check(meta['og:image:width'] === '1200' && meta['og:image:height'] === '630', `${prefix}incorrect social image dimensions`)
    check(meta['twitter:card'] === 'summary_large_image', `${prefix}incorrect Twitter card`)
    if (meta['og:image']) imagePaths.add(new URL(meta['og:image']).pathname)
    for (const tag of html.matchAll(/<img\b[^>]*>/g)) {
        check(/\balt(?:\s*=|\s|\/?>)/.test(tag[0]), `${prefix}image without alt`)
    }
    for (const tag of html.matchAll(/<a\b[^>]*>/g)) {
        const attrs = attributes(tag[0])
        if (attrs.target === '_blank') check(attrs.rel?.split(' ').includes('noopener'), `${prefix}blank-target link without noopener`)
    }
    // Only asset-bearing elements are checked: canonical/schema URLs are not external requests.
    for (const tag of html.matchAll(/<(?:img|script|link|source)\b[^>]*>/g)) {
        const attrs = attributes(tag[0])
        if (attrs.rel === 'canonical') continue
        for (const value of [attrs.src, attrs.href, attrs.srcset]) {
            check(!value || !/(?:https?:)?\/\//.test(value), `${prefix}external asset ${value}`)
        }
    }
    const nodes = []
    for (const script of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
        try {
            const data = JSON.parse(script[1])
            check(data['@context'] === 'https://schema.org', `${prefix}incorrect schema context`)
            nodes.push(...(data['@graph'] ?? [data]))
            check(!/"(?:aggregateRating|review)"\s*:/.test(script[1]), `${prefix}unexpected review/rating`)
            schemas++
        } catch (error) { failures.push(`${prefix}invalid JSON-LD: ${error.message}`) }
    }
    const types = nodes.flatMap((node) => [node['@type']].flat())
    for (const type of ['Organization', 'WebSite', ...(!isError && route !== '/' ? ['BreadcrumbList'] : [])]) {
        check(types.filter((value) => value === type).length === 1, `${prefix}expected one ${type} schema`)
    }
    if (route === '/faq') check(types.includes('FAQPage'), `${prefix}missing FAQPage`)
    if (route === '/careers') check(types.filter((value) => value === 'JobPosting').length === 3, `${prefix}missing job entries`)
    if (route === '/contact') check(types.includes('LocalBusiness'), `${prefix}missing LocalBusiness`)
    if (/^\/projects\//.test(route)) check(types.includes('CreativeWork'), `${prefix}missing CreativeWork`)
    if (/^\/journal\/[^/]+$/.test(route)) {
        const article = nodes.find((node) => node['@type'] === 'Article')
        check(Boolean(article?.author?.name && article.datePublished && article.image?.url), `${prefix}missing article fields`)
        check(meta['og:type'] === 'article', `${prefix}incorrect article OG type`)
        const entry = sitemapEntries.find((entry) => entry.url === canonical[0]?.href)
        check(entry?.lastmod?.startsWith(article?.datePublished), `${prefix}lastmod must match article date`)
    }
    pages++
}

check(sitemapEntries.length === expectedUrls.size, `Sitemap has ${sitemapEntries.length} entries for ${expectedUrls.size} content pages`)
for (const entry of sitemapEntries) check(expectedUrls.has(entry.url), `Unexpected sitemap URL: ${entry.url}`)
for (const image of imagePaths) {
    const { width, height, format } = await sharp(path.join(output, image)).metadata()
    check(width === 1200 && height === 630 && format === 'jpeg', `${image}: incorrect image format or dimensions`)
}
for (const [name, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
    const metadata = await sharp(path.join(output, name)).metadata()
    check(metadata.width === size && metadata.height === size, `${name}: incorrect icon dimensions`)
}
for (const file of ['icon.svg', 'favicon.ico', '_headers']) await access(path.join(output, file))
const manifest = JSON.parse(await readFile(path.join(output, 'manifest.webmanifest'), 'utf8'))
check(manifest.theme_color === '#10100F' && manifest.background_color === '#10100F', 'Incorrect manifest colours')

if (failures.length) {
    console.error(failures.join('\n'))
    process.exitCode = 1
} else {
    console.log(`SEO verified: ${pages - 1} content pages + static 404, ${sitemapEntries.length} sitemap URLs, ${schemas} JSON-LD blocks, ${imagePaths.size} social JPEGs. Origin: ${origin}`)
}
