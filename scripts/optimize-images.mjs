import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const sourceDir = path.resolve('public/images/source')
const outDir = path.resolve('public/images')
const projectsDir = path.join(outDir, 'projects')

fs.mkdirSync(projectsDir, { recursive: true })

function pagePath(n) {
  return path.join(sourceDir, `page-${String(n).padStart(2, '0')}.jpg`)
}

async function writeJpeg(input, output, { width, quality = 80, left, top, cropW, cropH }) {
  let pipeline = sharp(input)
  if (left != null) {
    const meta = await sharp(input).metadata()
    const region = {
      left: Math.round(left),
      top: Math.round(top),
      width: Math.round(cropW),
      height: Math.round(cropH),
    }
    // Clamp to image bounds
    region.width = Math.min(region.width, (meta.width ?? region.width) - region.left)
    region.height = Math.min(region.height, (meta.height ?? region.height) - region.top)
    pipeline = pipeline.extract(region)
  }
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true })
  await pipeline.jpeg({ quality, mozjpeg: true }).toFile(output)
  const size = fs.statSync(output).size
  console.log(`Wrote ${output} (${Math.round(size / 1024)} KB)`)
}

const p1 = pagePath(1)
const p2 = pagePath(2)
const p3 = pagePath(3)
const p4 = pagePath(4)
const p6 = pagePath(6)

for (const p of [p1, p2, p3, p4, p6]) {
  if (!fs.existsSync(p)) {
    console.error(`Missing source: ${p}. Run npm run extract-pdf first.`)
    process.exit(1)
  }
}

const meta1 = await sharp(p1).metadata()
const W = meta1.width ?? 2500
const H = meta1.height ?? 3006

// Hero: full page 1, web width
await writeJpeg(p1, path.join(outDir, 'hero.jpg'), { width: 1600, quality: 55 })

// About team: top banner of page 2 (approx top 28%)
await writeJpeg(p2, path.join(outDir, 'about-team.jpg'), {
  width: 1400,
  quality: 80,
  left: Math.round(W * 0.04),
  top: Math.round(H * 0.04),
  cropW: Math.round(W * 0.92),
  cropH: Math.round(H * 0.28),
})

// Contact background: upper portion of page 6
await writeJpeg(p6, path.join(outDir, 'contact-bg.jpg'), {
  width: 1600,
  quality: 78,
  left: 0,
  top: 0,
  cropW: W,
  cropH: Math.round(H * 0.62),
})

// Page 3: 3x3 project grid — margins/gaps estimated from brochure layout
const meta3 = await sharp(p3).metadata()
const w3 = meta3.width ?? W
const h3 = meta3.height ?? H
const marginX = w3 * 0.06
const marginTop = h3 * 0.08
const marginBottom = h3 * 0.08
const gapX = w3 * 0.025
const gapY = h3 * 0.02
const cellW = (w3 - marginX * 2 - gapX * 2) / 3
const cellH = (h3 - marginTop - marginBottom - gapY * 2) / 3

const page3Projects = [
  { id: 'interior-feature-wall', row: 0, col: 0 },
  { id: 'scaffolded-build', row: 0, col: 1 },
  { id: 'concrete-corner', row: 0, col: 2 },
  { id: 'beige-residence', row: 1, col: 0 },
  { id: 'hillside-estate', row: 1, col: 1 },
  { id: 'pink-structure', row: 1, col: 2 },
  { id: 'blue-hillside-home', row: 2, col: 0 },
  { id: 'peach-balcony-home', row: 2, col: 1 },
  { id: 'yellow-modern', row: 2, col: 2 },
]

for (const proj of page3Projects) {
  await writeJpeg(p3, path.join(projectsDir, `${proj.id}.jpg`), {
    width: 800,
    quality: 78,
    left: marginX + proj.col * (cellW + gapX),
    top: marginTop + proj.row * (cellH + gapY),
    cropW: cellW,
    cropH: cellH,
  })
}

// Page 4: 3 across top + 1 bottom-left
const meta4 = await sharp(p4).metadata()
const w4 = meta4.width ?? W
const h4 = meta4.height ?? H
const m4x = w4 * 0.06
const m4top = h4 * 0.1
const g4x = w4 * 0.025
const g4y = h4 * 0.03
const c4w = (w4 - m4x * 2 - g4x * 2) / 3
const c4h = h4 * 0.28

const page4Projects = [
  { id: 'cream-two-story', row: 0, col: 0 },
  { id: 'red-corner-facade', row: 0, col: 1 },
  { id: 'hardware-warehouse', row: 0, col: 2 },
  { id: 'mustard-louver-building', row: 1, col: 0 },
]

for (const proj of page4Projects) {
  await writeJpeg(p4, path.join(projectsDir, `${proj.id}.jpg`), {
    width: 800,
    quality: 78,
    left: m4x + proj.col * (c4w + g4x),
    top: m4top + proj.row * (c4h + g4y),
    cropW: c4w,
    cropH: c4h,
  })
}

// Featured hero crop also as project thumb
await writeJpeg(p1, path.join(projectsDir, 'hillside-resort.jpg'), {
  width: 800,
  quality: 78,
})

console.log('Image optimization complete.')
