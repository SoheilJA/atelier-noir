import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE = 'images-src'
const OUTPUT = 'public/images'
const WIDTHS = [480, 800, 1200, 1920]

await mkdir(OUTPUT, { recursive: true })

for (const file of process.argv.includes('--seo') ? [] : await readdir(SOURCE)) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue

    const input = path.join(SOURCE, file)
    const name = path.parse(file).name
    const { width } = await sharp(input).metadata()
    if (width < 1920) console.warn(`! ${file}: width is only ${width}px`)

    for (const w of WIDTHS) {
        await sharp(input)
            .rotate()
            .resize({ width: w })
            .webp({ quality: 72 })
            .toFile(path.join(OUTPUT, `${name}-${w}.webp`))
    }
    console.log(`✓ ${name}`)
}

// Social crawlers need JPEGs. Reuse the optimized images so this also works
// without the untracked source library on a clean checkout.
const socialOutput = 'public/og'
await mkdir(socialOutput, { recursive: true })
const images = await readdir(OUTPUT)
for (const file of images.filter((file) => /^(project-|journal-).*?-1920\.webp$/.test(file) && !/-\d+-1920\.webp$/.test(file))) {
    const name = file.replace('-1920.webp', '')
    await sharp(path.join(OUTPUT, file))
        .resize(1200, 630, { fit: 'cover', position: 'attention' })
        .jpeg({ quality: 84, mozjpeg: true })
        .toFile(path.join(socialOutput, `${name}.jpg`))
}
await sharp(path.join(OUTPUT, 'hero-1920.webp'))
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(socialOutput, 'default.jpg'))

const icon = await readFile('public/icon.svg')
for (const [name, size] of [['apple-touch-icon', 180], ['icon-192', 192], ['icon-512', 512]]) {
    await sharp(icon).resize(size, size).png().toFile(`public/${name}.png`)
}

// ICO directory containing PNG frames, supported by current browsers and Windows.
const sizes = [16, 32, 48]
const frames = await Promise.all(sizes.map((size) => sharp(icon).resize(size, size).png().toBuffer()))
const directory = Buffer.alloc(6 + frames.length * 16)
directory.writeUInt16LE(1, 2)
directory.writeUInt16LE(frames.length, 4)
let offset = directory.length
frames.forEach((frame, index) => {
    const entry = 6 + index * 16
    directory[entry] = sizes[index]
    directory[entry + 1] = sizes[index]
    directory.writeUInt16LE(1, entry + 4)
    directory.writeUInt16LE(32, entry + 6)
    directory.writeUInt32LE(frame.length, entry + 8)
    directory.writeUInt32LE(offset, entry + 12)
    offset += frame.length
})
await writeFile('public/favicon.ico', Buffer.concat([directory, ...frames]))
console.log('Generated social JPEGs and the AN icon set.')
