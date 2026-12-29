import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  certifications as baseCertifications,
  education as baseEducation,
  experience as baseExperience,
  languages as baseLanguages,
  profile as baseProfile,
  resumeSkills as baseResumeSkills,
  summary as baseSummary,
  technologies as baseTechnologies,
  type ExperienceRole,
} from '../data/cv'

const __dirname = dirname(fileURLToPath(import.meta.url))

function cliArg(name: string) {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : null
}

const outPath = resolve(
  cliArg('--out') || join(__dirname, '..', 'public', 'felipe-silva-resume.pdf'),
)

type SkillGroups = Record<string, readonly string[]>

type CvData = {
  profile: typeof baseProfile
  summary: string[]
  technologies: typeof baseTechnologies
  resumeSkills: SkillGroups
  experience: ExperienceRole[]
  education: typeof baseEducation
  certifications: typeof baseCertifications
  languages: typeof baseLanguages
}

function loadCvData(): CvData {
  const dataPath = cliArg('--data')
  if (!dataPath) {
    return {
      profile: baseProfile,
      summary: baseSummary,
      technologies: baseTechnologies,
      resumeSkills: baseResumeSkills,
      experience: baseExperience,
      education: baseEducation,
      certifications: baseCertifications,
      languages: baseLanguages,
    }
  }

  const parsed = JSON.parse(
    readFileSync(resolve(dataPath), 'utf8'),
  ) as Partial<CvData>
  return {
    profile: { ...baseProfile, ...parsed.profile },
    summary: parsed.summary ?? baseSummary,
    technologies: parsed.technologies ?? baseTechnologies,
    resumeSkills: parsed.resumeSkills ?? baseResumeSkills,
    experience: parsed.experience ?? baseExperience,
    education: parsed.education ?? baseEducation,
    certifications: parsed.certifications ?? baseCertifications,
    languages: parsed.languages ?? baseLanguages,
  }
}

const {
  profile,
  summary,
  resumeSkills,
  experience,
  education,
  certifications,
  languages,
} = loadCvData()

const PAGE_WIDTH = 612
const PAGE_HEIGHT = 792
const MARGIN_X = 54
const MARGIN_TOP = 44
const MARGIN_BOTTOM = 42
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2
const BODY_SIZE = 9.4
const BODY_LEADING = 14.2

const INK: [number, number, number] = [0.04, 0.07, 0.13]
const MUTED: [number, number, number] = [0.29, 0.33, 0.4]
const ACCENT: [number, number, number] = [0.17, 0.29, 0.21]
const RULE_STRONG: [number, number, number] = [0.17, 0.29, 0.21]
const RULE_SOFT: [number, number, number] = [0.78, 0.8, 0.83]

const HELVETICA_WIDTHS =
  '278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584'
const HELVETICA_BOLD_WIDTHS =
  '278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584'

type TextRun = { text: string; bold: boolean }

type Block =
  | { type: 'paragraph'; runs: TextRun[] }
  | { type: 'bullet'; runs: TextRun[] }
  | { type: 'labelled'; label: string; runs: TextRun[] }

type Entry = {
  heading: string
  role: string
  period: string
  meta: string
  blocks: Block[]
}

type Section = {
  title: string
  blocks: Block[]
  entries: Entry[]
}

type Doc = {
  header: {
    name: string
    title: string
    focus: string
    location: string
    phone: string
    email: string
    linkedin: string
    github: string
    website: string
  }
  sections: Section[]
}

function toWidthTable(spec: string) {
  const values = spec.split(' ').map(Number)
  const table = new Map<number, number>()
  values.forEach((width, index) => table.set(32 + index, width))
  table.set(0x95, 350)
  return table
}

const WIDTHS = {
  regular: toWidthTable(HELVETICA_WIDTHS),
  bold: toWidthTable(HELVETICA_BOLD_WIDTHS),
}

const UNICODE_REPLACEMENTS: Record<string, string> = {
  '\u2192': '->',
  '\u2248': '~',
  '\u00b7': '|',
  '\u2022': '-',
  '\u2012': '-',
  '\u2013': '-',
  '\u2014': '-',
  '\u2212': '-',
  '\u201c': '"',
  '\u201d': '"',
  '\u2018': "'",
  '\u2019': "'",
  '\u00a0': ' ',
  '\u0095': '|',
}

function normalizeText(text: string) {
  let out = ''
  for (const ch of text) {
    if (Object.prototype.hasOwnProperty.call(UNICODE_REPLACEMENTS, ch)) {
      out += UNICODE_REPLACEMENTS[ch]
      continue
    }
    const cp = ch.codePointAt(0) ?? 0
    if (cp <= 0xff) {
      out += ch
      continue
    }
    const folded = ch.normalize('NFD').replace(/\p{M}/gu, '')
    out += folded || '?'
  }
  return out.replace(/\s{2,}/g, ' ')
}

function charWidth(code: number, bold: boolean) {
  const table = bold ? WIDTHS.bold : WIDTHS.regular
  if (table.has(code)) return table.get(code) as number
  const folded = String.fromCharCode(code)
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
  const foldedCode = folded.charCodeAt(0)
  if (table.has(foldedCode)) return table.get(foldedCode) as number
  return 556
}

function measure(text: string, size: number, bold: boolean, tracking = 0) {
  let total = 0
  for (const ch of text) total += charWidth(ch.charCodeAt(0), bold)
  return (total / 1000) * size + tracking * text.length
}

function run(text: string, bold = false): TextRun[] {
  const normalized = normalizeText(text)
  return normalized ? [{ text: normalized, bold }] : []
}

const KEEP_TOGETHER = [
  'ASP.NET Core Web API',
  'ASP.NET Core Identity',
  'Entity Framework Core',
  'Azure Service Bus',
  'Azure Blob Storage',
  'Azure App Service',
  'Azure Functions',
  'Azure DevOps',
  'Clean Architecture',
  'Legacy modernization',
  'ASP.NET Identity',
  'ASP.NET Core',
  'ASP.NET MVC',
  '.NET Framework',
  'GitLab CI/CD',
  'SQL Server',
  'REST APIs',
  '.NET Core',
  '.NET 8',
  'AWS Lambda',
  'Razor Pages',
  'Razor views',
  'Node.js',
  'Next.js',
].sort((a, b) => b.length - a.length)

function bareToken(text: string) {
  return text.replace(/^[^A-Za-z0-9.+#]+|[^A-Za-z0-9+.#]+$/g, '')
}

function phraseWordCount(
  words: Array<TextRun & { space: boolean }>,
  start: number,
) {
  const parts: string[] = []
  for (let index = start; index < words.length && parts.length < 4; index++) {
    if (!words[index].space) parts.push(bareToken(words[index].text))
  }
  const joined = parts.join(' ')
  for (const phrase of KEEP_TOGETHER) {
    if (joined === phrase || joined.startsWith(`${phrase} `)) {
      return phrase.split(' ').length
    }
  }
  return 1
}

function wrapRuns(runs: TextRun[], maxWidth: number, size: number, tracking = 0) {
  const words: Array<TextRun & { space: boolean }> = []
  runs.forEach((item) => {
    const pieces = item.text.split(/(\s+)/)
    pieces.forEach((piece) => {
      if (!piece) return
      words.push({ text: piece, bold: item.bold, space: /^\s+$/.test(piece) })
    })
  })

  const lines: TextRun[][] = []
  let line: Array<TextRun & { space: boolean }> = []
  let width = 0

  const flush = () => {
    while (line.length && line[line.length - 1].space) line.pop()
    if (line.length) {
      lines.push(line.map(({ text, bold }) => ({ text, bold })))
    }
    line = []
    width = 0
  }

  let index = 0
  while (index < words.length) {
    const word = words[index]
    if (word.space) {
      if (line.length) {
        line.push(word)
        width += measure(word.text, size, word.bold, tracking)
      }
      index += 1
      continue
    }

    const count = phraseWordCount(words, index)
    const chunk: Array<TextRun & { space: boolean }> = []
    let taken = 0
    let cursor = index
    while (cursor < words.length && taken < count) {
      chunk.push(words[cursor])
      if (!words[cursor].space) taken += 1
      cursor += 1
    }
    const chunkWidth = chunk.reduce(
      (sum, item) => sum + measure(item.text, size, item.bold, tracking),
      0,
    )
    if (width + chunkWidth > maxWidth && line.length && chunkWidth <= maxWidth) {
      flush()
    }
    chunk.forEach((item) => {
      const itemWidth = measure(item.text, size, item.bold, tracking)
      if (item.space && !line.length) return
      if (width + itemWidth > maxWidth && line.length) flush()
      if (item.space && !line.length) return
      line.push(item)
      width += itemWidth
    })
    index = cursor
  }
  flush()

  return lines.map((parts) => {
    const merged: TextRun[] = []
    parts.forEach((part) => {
      const last = merged[merged.length - 1]
      if (last && last.bold === part.bold) last.text += part.text
      else merged.push({ text: part.text, bold: part.bold })
    })
    return merged
  })
}

function paragraphBlock(text: string): Block {
  return { type: 'paragraph', runs: run(text) }
}

function bulletBlock(text: string): Block {
  return { type: 'bullet', runs: run(text) }
}

function labelledBlock(label: string, text: string): Block {
  return { type: 'labelled', label, runs: run(text) }
}

function experienceEntry(role: ExperienceRole): Entry {
  return {
    heading: role.company,
    role: role.role,
    period: role.period,
    meta: role.industry,
    blocks: role.bullets.map((bullet) => bulletBlock(bullet)),
  }
}

function buildDoc(): Doc {
  return {
    header: {
      name: profile.name.toUpperCase(),
      title: `${profile.title}`,
      focus: profile.resumeFocus,
      location: profile.location,
      phone: profile.phone,
      email: profile.email,
      linkedin: profile.linkedin.replace(/^https?:\/\//, ''),
      github: profile.github.replace(/^https?:\/\//, ''),
      website: profile.siteUrl.replace(/^https?:\/\//, ''),
    },
    sections: [
      {
        title: 'PROFESSIONAL SUMMARY',
        blocks: summary.map((text) => paragraphBlock(text)),
        entries: [],
      },
      {
        title: 'TECHNICAL SKILLS',
        blocks: Object.entries(resumeSkills).map(([label, items]) =>
          labelledBlock(label, items.join(', ')),
        ),
        entries: [],
      },
      {
        title: 'PROFESSIONAL EXPERIENCE',
        blocks: [],
        entries: experience.map(experienceEntry),
      },
      {
        title: 'EDUCATION',
        blocks: [],
        entries: education.map((entry) => ({
          heading: entry.institution,
          role: entry.degree,
          period: entry.period,
          meta: '',
          blocks: [],
        })),
      },
      {
        title: 'CERTIFICATIONS',
        blocks: certifications.map((entry) =>
          paragraphBlock(`${entry.name}, ${entry.issuer}, ${entry.date}`),
        ),
        entries: [],
      },
      {
        title: 'LANGUAGES',
        blocks: [
          paragraphBlock(
            languages
              .map((language) => `${language.name}: ${language.level}`)
              .join('  |  '),
          ),
        ],
        entries: [],
      },
    ],
  }
}

const ops: string[][] = []
const links: Array<Array<{ rect: number[]; uri: string }>> = []
let pageOps: string[] = []
let pageLinks: Array<{ rect: number[]; uri: string }> = []
let cursorY = 0
let gapBoostByPage: number[] = []
let gapSlotsByPage: number[] = []
let pageEndByPage: number[] = []

function noteGap() {
  gapSlotsByPage[pageNumber] = (gapSlotsByPage[pageNumber] || 0) + 1
  const boost = gapBoostByPage[pageNumber] || 0
  if (boost) cursorY -= boost
}

function rgb(color: number[]) {
  return color.map((value) => value.toFixed(3)).join(' ')
}

function pdfString(text: string) {
  let out = '('
  for (const ch of text) {
    const cp = ch.codePointAt(0) ?? 0
    if (ch === '(' || ch === ')' || ch === '\\') out += `\\${ch}`
    else if (cp >= 32 && cp <= 126) out += ch
    else if (cp <= 0xff) out += `\\${cp.toString(8).padStart(3, '0')}`
    else out += '?'
  }
  return `${out})`
}

function drawRuns(
  runs: TextRun[],
  x: number,
  y: number,
  size: number,
  color: number[],
  tracking = 0,
) {
  let cursorX = x
  pageOps.push(
    `BT ${rgb(color)} rg ${tracking ? `${tracking.toFixed(2)} Tc` : '0 Tc'}`,
  )
  runs.forEach((item) => {
    pageOps.push(`/${item.bold ? 'F2' : 'F1'} ${size} Tf`)
    pageOps.push(`1 0 0 1 ${cursorX.toFixed(2)} ${y.toFixed(2)} Tm`)
    pageOps.push(`${pdfString(item.text)} Tj`)
    cursorX += measure(item.text, size, item.bold, tracking)
  })
  pageOps.push('ET')
  return cursorX
}

function drawText(
  text: string,
  x: number,
  y: number,
  size: number,
  color: number[],
  { bold = false, tracking = 0 }: { bold?: boolean; tracking?: number } = {},
) {
  return drawRuns([{ text, bold }], x, y, size, color, tracking)
}

function drawRule(y: number, color: number[], thickness = 0.6, width = CONTENT_WIDTH) {
  pageOps.push(
    `${rgb(color)} rg ${MARGIN_X} ${(y - thickness).toFixed(2)} ${width} ${thickness} re f`,
  )
}

function addLink(x: number, y: number, width: number, height: number, uri: string) {
  pageLinks.push({ rect: [x, y, x + width, y + height], uri })
}

let pageNumber = 0
let currentSection = ''

function leading() {
  return pageNumber > 1 ? 16.6 : BODY_LEADING
}

function startPage() {
  if (pageOps.length) {
    pageEndByPage[pageNumber] = cursorY
    ops.push(pageOps)
    links.push(pageLinks)
  }
  pageOps = []
  pageLinks = []
  cursorY = PAGE_HEIGHT - MARGIN_TOP
  pageNumber += 1
  if (pageNumber > 1) {
    drawContinuationHeader()
    if (currentSection) drawSectionTitle(currentSection, true)
  }
}

function ensureSpace(height: number) {
  if (cursorY - height < MARGIN_BOTTOM) startPage()
}

function drawContinuationHeader() {
  const line = [doc.header.name, doc.header.email, doc.header.phone]
    .filter(Boolean)
    .join('   |   ')
  drawText(line, MARGIN_X, cursorY, 8.6, MUTED)
  cursorY -= 12
  drawRule(cursorY, RULE_SOFT, 0.55)
  cursorY -= 22
}

type ContactItem = { text: string; uri?: string }

function drawContactRow(items: ContactItem[], size: number) {
  const sep = '   |   '
  let x = MARGIN_X
  items.forEach((item, index) => {
    if (index > 0) {
      const sepWidth = measure(sep, size, false)
      const width = measure(item.text, size, false)
      if (x + sepWidth + width > MARGIN_X + CONTENT_WIDTH) {
        cursorY -= 13
        x = MARGIN_X
      } else {
        drawText(sep, x, cursorY, size, MUTED)
        x += sepWidth
      }
    }
    const width = measure(item.text, size, false)
    drawText(item.text, x, cursorY, size, item.uri ? ACCENT : MUTED)
    if (item.uri) addLink(x, cursorY - 2, width, 11, item.uri)
    x += width
  })
}

function drawHeader(header: Doc['header']) {
  drawText(header.name, MARGIN_X, cursorY - 18, 22, INK, {
    bold: true,
  })
  cursorY -= 38

  drawText(header.title, MARGIN_X, cursorY, 11.5, ACCENT, { bold: true })
  cursorY -= 16

  if (header.focus) {
    drawText(header.focus, MARGIN_X, cursorY, 9.2, MUTED)
    cursorY -= 16
  }

  const contactRows: ContactItem[][] = [
    [
      { text: header.location },
      { text: header.phone, uri: `tel:${header.phone.replace(/[^\d+]/g, '')}` },
      { text: header.email, uri: `mailto:${header.email}` },
    ],
    [
      { text: header.linkedin, uri: `https://${header.linkedin}` },
      { text: header.github, uri: `https://${header.github}` },
      { text: header.website, uri: `https://${header.website}` },
    ],
  ]

  contactRows.forEach((row, index) => {
    const items = row.filter((item) => item.text)
    if (!items.length) return
    drawContactRow(items, 8.5)
    cursorY -= index === contactRows.length - 1 ? 14 : 13
  })

  drawRule(cursorY, RULE_STRONG, 1.1)
  cursorY -= 22
}

function drawSectionTitle(title: string, continued = false) {
  if (!continued) {
    if (pageNumber > 1) cursorY -= 8
    ensureSpace(46)
  }
  currentSection = title
  drawText(title, MARGIN_X, cursorY, 9.2, ACCENT, { bold: true })
  cursorY -= 8
  drawRule(cursorY, RULE_SOFT, 0.6)
  cursorY -= pageNumber > 1 ? 18 : 14
}

function drawParagraph(
  runs: TextRun[],
  { size = BODY_SIZE, color = INK, indent = 0, gap = 8 } = {},
) {
  const lines = wrapRuns(runs, CONTENT_WIDTH - indent, size)
  lines.forEach((line) => {
    ensureSpace(leading() + 2)
    drawRuns(line, MARGIN_X + indent, cursorY, size, color)
    cursorY -= leading()
  })
  cursorY -= pageNumber > 1 ? gap + 4 : gap
}

function drawBullet(runs: TextRun[], { size = BODY_SIZE } = {}) {
  const indent = 14
  const lines = wrapRuns(runs, CONTENT_WIDTH - indent, size)
  lines.forEach((line, index) => {
    ensureSpace(leading() + 2)
    if (index === 0) {
      drawText('-', MARGIN_X + 1, cursorY, size, ACCENT)
    }
    drawRuns(line, MARGIN_X + indent, cursorY, size, INK)
    cursorY -= leading()
  })
  cursorY -= pageNumber > 1 ? 6 : 3.5
}

function labelledRuns(label: string, runs: TextRun[]): TextRun[] {
  return [{ text: `${label}: `, bold: true }, ...runs]
}

function drawLabelled(label: string, runs: TextRun[]) {
  drawParagraph(labelledRuns(label, runs), { gap: 4 })
}

function headingFitsWithPeriod(entry: Entry) {
  if (!entry.period) return true
  const companyWidth = measure(entry.heading, 11, true)
  const periodWidth = measure(entry.period, 9, false)
  return companyWidth + 18 + periodWidth <= CONTENT_WIDTH
}

function entryHeight(entry: Entry) {
  let height = headingFitsWithPeriod(entry) ? 16 : 31
  if (entry.role || entry.meta) height += 16
  entry.blocks.forEach((block) => {
    if (block.type === 'bullet') {
      const lines = wrapRuns(block.runs, CONTENT_WIDTH - 14, BODY_SIZE)
      height += lines.length * leading() + (pageNumber > 1 ? 6 : 3.5)
    } else if (block.type === 'labelled') {
      const lines = wrapRuns(
        labelledRuns(block.label, block.runs),
        CONTENT_WIDTH,
        BODY_SIZE,
      )
      height += lines.length * leading() + 4
    } else {
      const lines = wrapRuns(block.runs, CONTENT_WIDTH, BODY_SIZE)
      height += lines.length * leading() + 6
    }
  })
  return height + 10
}

function drawEntry(entry: Entry) {
  ensureSpace(entryHeight(entry))

  drawText(entry.heading, MARGIN_X, cursorY, 11, INK, { bold: true })
  if (entry.period && headingFitsWithPeriod(entry)) {
    const periodWidth = measure(entry.period, 9, false)
    drawText(
      entry.period,
      MARGIN_X + CONTENT_WIDTH - periodWidth,
      cursorY,
      9,
      MUTED,
    )
    cursorY -= 16
  } else {
    cursorY -= 16
    if (entry.period) {
      drawText(entry.period, MARGIN_X, cursorY, 9, MUTED)
      cursorY -= 15
    }
  }

  const subtitle = [entry.role, entry.meta].filter(Boolean).join('   |   ')
  if (subtitle) {
    drawText(subtitle, MARGIN_X, cursorY, 9.2, ACCENT)
    cursorY -= 16
  }

  entry.blocks.forEach((block) => {
    if (block.type === 'bullet') drawBullet(block.runs)
    else if (block.type === 'labelled') drawLabelled(block.label, block.runs)
    else drawParagraph(block.runs, { gap: 6 })
  })

  cursorY -= pageNumber > 1 ? 16 : 8
  noteGap()
}

const doc = buildDoc()

function resetLayout() {
  ops.length = 0
  links.length = 0
  pageOps = []
  pageLinks = []
  pageNumber = 0
  currentSection = ''
  cursorY = 0
  gapSlotsByPage = []
  pageEndByPage = []
}

function renderDocument(boostByPage: number[]) {
  resetLayout()
  gapBoostByPage = boostByPage
  startPage()
  drawHeader(doc.header)

  doc.sections.forEach((section) => {
    drawSectionTitle(section.title)
    section.blocks.forEach((block) => {
      if (block.type === 'bullet') drawBullet(block.runs)
      else if (block.type === 'labelled') drawLabelled(block.label, block.runs)
      else drawParagraph(block.runs)
    })
    section.entries.forEach((entry, index) => {
      if (
        section.title === 'PROFESSIONAL EXPERIENCE' &&
        index === 2 &&
        pageNumber === 1
      ) {
        startPage()
      }
      drawEntry(entry)
    })
    currentSection = ''
    cursorY -= 6
    noteGap()
  })

  pageEndByPage[pageNumber] = cursorY
  ops.push(pageOps)
  links.push(pageLinks)
}

renderDocument([])

const boostByPage: number[] = []
pageEndByPage.forEach((endY, page) => {
  if (!page) return
  const leftover = endY - MARGIN_BOTTOM
  const slots = gapSlotsByPage[page] || 0
  if (leftover < 90 || slots < 2) {
    boostByPage[page] = 0
    return
  }
  boostByPage[page] = Math.min(20, leftover / slots)
})

if (boostByPage.some((value) => value > 0)) {
  const firstPassPages = ops.length
  renderDocument(boostByPage)
  if (ops.length !== firstPassPages) renderDocument([])
}

const objects: string[] = []
const add = (content: string) => {
  objects.push(content)
  return objects.length
}

const catalogId = add('')
const pagesId = add('')
const fontId = add(
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
)
const fontBoldId = add(
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
)
const infoId = add(
  `<< /Title ${pdfString(`${doc.header.name} - ${doc.header.title}`)} /Author ${pdfString(doc.header.name)} /Subject ${pdfString(doc.header.focus)} /Creator ${pdfString('data/cv.ts')} /Producer ${pdfString('portfolio resume builder')} >>`,
)

const pageIds: number[] = []

ops.forEach((pageContent, index) => {
  const stream = pageContent.join('\n')
  const streamBytes = Buffer.from(stream, 'latin1')
  const contentId = add(
    `<< /Length ${streamBytes.length} >>\nstream\n${stream}\nendstream`,
  )

  const annots = links[index].map(
    (link) =>
      `<< /Type /Annot /Subtype /Link /Rect [${link.rect
        .map((value) => value.toFixed(2))
        .join(
          ' ',
        )}] /Border [0 0 0] /A << /S /URI /URI ${pdfString(link.uri)} >> >>`,
  )
  const annotsEntry = annots.length ? ` /Annots [${annots.join(' ')}]` : ''

  pageIds.push(
    add(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Contents ${contentId} 0 R${annotsEntry} /Resources << /Font << /F1 ${fontId} 0 R /F2 ${fontBoldId} 0 R >> >> >>`,
    ),
  )
})

objects[catalogId - 1] =
  `<< /Type /Catalog /Pages ${pagesId} 0 R /Lang (en-US) >>`
objects[pagesId - 1] =
  `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`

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
xref += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R /Info ${infoId} 0 R >>\n`
xref += `startxref\n${xrefStart}\n%%EOF`
chunks.push(Buffer.from(xref, 'latin1'))

mkdirSync(dirname(outPath), { recursive: true })
writeFileSync(outPath, Buffer.concat(chunks))
console.log(`Wrote ${outPath} from data/cv.ts (${ops.length} page(s))`)
