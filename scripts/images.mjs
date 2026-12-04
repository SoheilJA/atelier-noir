import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE = 'images-src'
const OUTPUT = 'public/images'
const WIDTHS = [480, 800, 1200, 1920]

await mkdir(OUTPUT, { recursive: true })

for (const file of await readdir(SOURCE)) {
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