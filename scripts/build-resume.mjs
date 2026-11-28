import { writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

const navy = rgb(0.027, 0.094, 0.18)
const gold = rgb(0.54, 0.41, 0.16)
const ink = rgb(0.08, 0.14, 0.24)
const muted = rgb(0.32, 0.3, 0.27)
const rule = rgb(0.82, 0.76, 0.66)

const roles = [
  {
    title: 'IT Program Manager',
    meta: 'Hexaware (Freddie Mac account)  |  February 2024 - Present',
    lines: [
      'Own end-to-end program plans covering technical scope, resources, and timelines.',
      'Facilitate Executive Steering Committee sessions with SVPs; drive priority alignment and risk escalation.',
      'Build and maintain RAID logs and contingency plans; remove blockers early.',
      'Partner with engineering, product, and business stakeholders to lock scope to business goals.',
      'Use enterprise-authorized AI for planning and executive reporting, with human validation.',
      'Champion agile methods and reuse-first practices.',
    ],
  },
  {
    title: 'IT Services Lead',
    meta: 'Deloitte  |  May 2016 - July 2023',
    lines: [
      'Led ITIL-based service management for a key client account, consistently exceeding SLAs.',
      'Managed global ServiceNow operations and trained teams on Incident, Problem, and Change.',
      'Standardized ITSM processes in bid management and modernized dashboards.',
    ],
  },
  {
    title: 'Operation Lead / Delivery',
    meta: 'Technosoft Global Services  |  September 2015 - April 2016',
    lines: [
      'Drove root-cause analysis across 8,000+ production facilities supporting multi-country clients.',
      'Built KPI and SLA dashboards and was the single point of contact for technical teams.',
      'Automated analytical reporting and administered schedules for a 24x7 global support team.',
    ],
  },
  {
    title: 'Lead Infrastructure Engineer',
    meta: 'Mphasis  |  January 2012 - January 2015',
    lines: [
      'Owned Incident, Problem, and Change tickets and served as Change Advisory Board approver.',
      'Led the HPSM-ServiceNow integration across global sites.',
      'Defined service standards and an escalation matrix.',
    ],
  },
]

function wrap(text, font, size, width) {
  const words = text.split(' ')
  const lines = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (font.widthOfTextAtSize(next, size) > width && line) {
      lines.push(line)
      line = word
    } else line = next
  }
  if (line) lines.push(line)
  return lines
}

const doc = await PDFDocument.create()
doc.setTitle('Saleem Akhtar Mohammed — IT Program Manager')
doc.setAuthor('Saleem Akhtar Mohammed')
doc.setSubject('Public resume. No phone number or street address.')

const font = await doc.embedFont(StandardFonts.Helvetica)
const bold = await doc.embedFont(StandardFonts.HelveticaBold)

let page = doc.addPage([612, 792])
let y = 792

function newPage() {
  page = doc.addPage([612, 792])
  y = 750
}

function ensure(height) {
  if (y - height < 48) newPage()
}

function text(value, options) {
  const size = options.size ?? 11
  const face = options.face ?? font
  const color = options.color ?? ink
  const lines = wrap(value, face, size, options.width ?? 516)
  ensure(lines.length * (size + 3) + 2)
  for (const line of lines) {
    page.drawText(line, { x: options.x ?? 48, y: y - size, size, font: face, color })
    y -= size + 3
  }
}

page.drawRectangle({ x: 0, y: 704, width: 612, height: 88, color: navy })
page.drawText('Saleem Akhtar Mohammed', { x: 48, y: 752, size: 22, font: bold, color: rgb(1, 1, 1) })
page.drawText('IT Program Manager  ·  Technology Delivery Leader', {
  x: 48,
  y: 730,
  size: 11,
  font: font,
  color: rgb(0.94, 0.83, 0.54),
})
page.drawText('Frisco, Texas  |  Dallas-Fort Worth', { x: 48, y: 714, size: 10, font: font, color: rgb(0.9, 0.9, 0.88) })
y = 684
text('linkedin.com/in/saleemakhtar-it', { size: 10, color: gold, face: bold })
y -= 8

function heading(label) {
  y -= 8
  ensure(28)
  page.drawText(label.toUpperCase(), { x: 48, y: y - 12, size: 11, font: bold, color: navy })
  y -= 18
  page.drawLine({ start: { x: 48, y }, end: { x: 564, y }, thickness: 0.6, color: rule })
  y -= 10
}

heading('Profile')
text(
  'Results-driven IT Program Manager with 14+ years leading enterprise technology delivery, ITSM, and cross-functional programs for financial services and global consulting clients. Known for executive-ready governance (RAID, ESC), agile adoption, and AI-assisted planning.',
  { size: 10.5, color: muted },
)

heading('Experience')
for (const role of roles) {
  ensure(48)
  text(role.title, { size: 12, face: bold })
  text(role.meta, { size: 10, color: gold })
  for (const line of role.lines) text(line, { size: 10.5, color: muted })
  y -= 6
}

heading('Skills')
text(
  'ServiceNow, Jira, Azure DevOps, Power BI, MS Project, SharePoint, SAP, Active Directory, Citrix, RSA, mainframes, and MS Office. Agile delivery with CSM and CSPO. AI tools include Jira Rovo, Copilot, and Teams AI.',
  { size: 10.5, color: muted },
)

heading('Certifications')
text('Certified ScrumMaster (CSM).', { size: 10.5 })
text('Certified Scrum Product Owner (CSPO).', { size: 10.5 })
text('ITIL v3 Expert (MALC, Service Strategy, Design, Transition, Operation, CSI).', { size: 10.5, color: muted })
text('Microsoft Certified: Azure Administrator Associate (AZ-103).', { size: 10.5, color: muted })

heading('Education')
text('Master of Computer Applications (MCA), Osmania University.', { size: 10.5 })
text('Master of Business Administration (MBA), Osmania University.', { size: 10.5, color: muted })
y -= 14
text('Public resume. LinkedIn only. No phone number, email address, or street address.', { size: 9, color: muted })

const bytes = await doc.save()
const destination = path.resolve('public/Saleem-Akhtar-Mohammed-Resume.pdf')
mkdirSync(path.dirname(destination), { recursive: true })
writeFileSync(destination, bytes)
console.log(`Wrote ${destination}`)
