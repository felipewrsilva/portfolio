import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { onePager, profile } from '../data/cv'

const __dirname = dirname(fileURLToPath(import.meta.url))

function cliArg(name: string) {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : null
}

const outPath = resolve(
  cliArg('--out') || join(__dirname, '..', 'public', 'felipe-silva-one-pager.pdf'),
)

const PAGE_WIDTH = 612
const PAGE_HEIGHT = 792
const MARGIN_X = 54
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2

function pdfString(value: string) {
  return `(${value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')})`
}

function wrap(text: string, size: number, width: number) {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (next.length * size * 0.5 > width && current) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines
}

const lines: string[] = []
let y = 742

function addText(text: string, size: number, bold = false, gap = 16) {
  const font = bold ? '/F2' : '/F1'
  for (const line of wrap(text, size, CONTENT_WIDTH)) {
    lines.push(`BT ${font} ${size} Tf ${MARGIN_X} ${y} Td ${pdfString(line)} Tj ET`)
    y -= gap
  }
}

addText(profile.name, 22, true, 26)
addText(`${profile.title}  |  ${profile.location}`, 11, false, 16)
addText(`${profile.email}  |  ${profile.phone}`, 10, false, 22)
addText(onePager.headline, 14, true, 20)
addText(onePager.positioning, 10, false, 14)
y -= 8
addText('Proof', 11, true, 16)
for (const proof of onePager.proofs) {
  addText(proof, 10, false, 14)
  y -= 4
}
y -= 6
addText(onePager.stack, 10, false, 14)
y -= 4
addText(onePager.availability, 10, false, 14)
y -= 10
addText(profile.siteUrl, 10, false, 14)
addText(profile.linkedin, 10, false, 14)

if (y < 48) {
  throw new Error('One-pager overflowed the page')
}

const stream = lines.join('\n')
const streamBytes = Buffer.from(stream, 'latin1')
const objects = [
  '<< /Type /Catalog /Pages 2 0 R /Lang (en-US) >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>`,
  `<< /Length ${streamBytes.length} >>\nstream\n${stream}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  `<< /Title ${pdfString(`${profile.name} - One-pager`)} /Author ${pdfString(profile.name)} /Creator ${pdfString('data/cv.ts')} >>`,
]

const chunks = [Buffer.from('%PDF-1.4\n', 'latin1')]
const offsets = [0]
for (let i = 0; i < objects.length; i++) {
  offsets.push(Buffer.concat(chunks).length)
  chunks.push(Buffer.from(`${i + 1} 0 obj\n${objects[i]}\nendobj\n`, 'latin1'))
}
const xrefStart = Buffer.concat(chunks).length
let xref = `xref\n0 ${objects.length + 1}\n`
xref += '0000000000 65535 f \n'
for (let i = 1; i <= objects.length; i++) {
  xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
}
xref += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 7 0 R >>\n`
xref += `startxref\n${xrefStart}\n%%EOF`
chunks.push(Buffer.from(xref, 'latin1'))

mkdirSync(dirname(outPath), { recursive: true })
writeFileSync(outPath, Buffer.concat(chunks))
console.log(`Wrote ${outPath} from data/cv.ts (1 page)`)
