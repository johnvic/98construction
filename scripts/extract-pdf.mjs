/**
 * Extract brochure page images from the image-based PDF.
 * Prefers embedded Flate+DCT page JPEGs (no native canvas required).
 */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { createRequire } from 'node:module'

const pdfPath = path.resolve('.docs/98 Construction_compressed.pdf')
const outDir = path.resolve('public/images/source')

fs.mkdirSync(outDir, { recursive: true })

const pdf = fs.readFileSync(pdfPath)

function extractEmbeddedPages() {
  const pages = []
  const marker = Buffer.from('/ImageName /98#20ConstructionPage#20')
  let searchFrom = 0

  while (true) {
    const nameIdx = pdf.indexOf(marker, searchFrom)
    if (nameIdx === -1) break

    const after = pdf.subarray(nameIdx + marker.length)
    const digitEnd = after.findIndex((b) => b < 0x30 || b > 0x39)
    const pageNum = Number(after.subarray(0, digitEnd === -1 ? 1 : digitEnd).toString('ascii'))

    // Walk backward to find enclosing obj start, then forward to stream
    const objStart = pdf.lastIndexOf(Buffer.from('obj'), nameIdx)
    const dictStart = pdf.lastIndexOf(Buffer.from('\n'), objStart)
    const streamToken = Buffer.from('stream')
    const streamIdx = pdf.indexOf(streamToken, nameIdx)
    if (streamIdx === -1 || streamIdx - nameIdx > 5000) {
      searchFrom = nameIdx + 1
      continue
    }

    let dataStart = streamIdx + streamToken.length
    if (pdf[dataStart] === 0x0d) dataStart++
    if (pdf[dataStart] === 0x0a) dataStart++

    const endToken = Buffer.from('endstream')
    let endIdx = pdf.indexOf(endToken, dataStart)
    if (endIdx === -1) {
      searchFrom = nameIdx + 1
      continue
    }

    let stream = pdf.subarray(dataStart, endIdx)
    if (stream[stream.length - 1] === 0x0a) stream = stream.subarray(0, -1)
    if (stream[stream.length - 1] === 0x0d) stream = stream.subarray(0, -1)

    // Check filters in nearby dict
    const dictSlice = pdf.subarray(Math.max(0, nameIdx - 400), streamIdx).toString('latin1')
    let jpeg = stream
    if (dictSlice.includes('/FlateDecode')) {
      jpeg = zlib.inflateSync(stream)
    }
    if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8) {
      console.warn(`Page ${pageNum}: not JPEG after decode`)
      searchFrom = nameIdx + 1
      continue
    }

    pages.push({ n: pageNum, data: jpeg })
    searchFrom = endIdx + endToken.length
  }

  return pages.sort((a, b) => a.n - b.n)
}

async function extractWithCanvas() {
  const require = createRequire(import.meta.url)
  const { createCanvas } = require('canvas')
  const { pathToFileURL } = await import('node:url')
  const pdfjsPath = path.dirname(require.resolve('pdfjs-dist/package.json'))
  const pdfjs = await import(pathToFileURL(path.join(pdfjsPath, 'legacy/build/pdf.mjs')).href)
  const data = new Uint8Array(pdf)
  const doc = await pdfjs.getDocument({ data, disableFontFace: true, useSystemFonts: true }).promise
  console.log(`Canvas render: ${doc.numPages} pages`)
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i)
    const viewport = page.getViewport({ scale: 1.5 })
    const canvas = createCanvas(viewport.width, viewport.height)
    const ctx = canvas.getContext('2d')
    await page.render({ canvasContext: ctx, viewport }).promise
    const out = path.join(outDir, `page-${String(i).padStart(2, '0')}.jpg`)
    fs.writeFileSync(out, canvas.toBuffer('image/jpeg', { quality: 0.85 }))
    console.log(`Wrote ${out}`)
  }
}

const embedded = extractEmbeddedPages()
if (embedded.length >= 6) {
  console.log(`Extracted ${embedded.length} embedded page JPEGs`)
  for (const page of embedded) {
    const out = path.join(outDir, `page-${String(page.n).padStart(2, '0')}.jpg`)
    fs.writeFileSync(out, page.data)
    console.log(`Wrote ${out} (${Math.round(page.data.length / 1024)} KB)`)
  }
} else {
  console.log(`Embedded extract found ${embedded.length} pages — trying pdfjs + canvas…`)
  await extractWithCanvas()
}
