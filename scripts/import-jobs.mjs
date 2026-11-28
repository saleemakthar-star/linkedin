import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const TAB_LINE = /^(?:#+\s*|===\s*)?(Product Owner|Other Agile Roles)\s*(?:===)?\s*$/i

export function parseCsv(text) {
  const rows = []
  let row = []
  let cell = ''
  let quoted = false
  const source = text.replace(/^\uFEFF/, '')
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i]
    if (quoted) {
      if (char === '"') {
        if (source[i + 1] === '"') {
          cell += '"'
          i += 1
        } else {
          quoted = false
        }
      } else {
        cell += char
      }
      continue
    }
    if (char === '"') quoted = true
    else if (char === ',') {
      row.push(cell)
      cell = ''
    } else if (char === '\n') {
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else if (char !== '\r') cell += char
  }
  if (cell.length || row.length) {
    row.push(cell)
    rows.push(row)
  }
  return rows.filter((record) => record.some((value) => value.trim()))
}

export function splitSections(text) {
  const sections = []
  let current = { name: '', lines: [] }
  let quoted = false
  let line = ''
  const source = `${text.replace(/^\uFEFF/, '')}\n`
  const pushLine = () => {
    const trimmed = line.trim()
    if (!quoted && trimmed.startsWith('#')) {
      line = ''
      return
    }
    const match = !quoted ? trimmed.match(TAB_LINE) : null
    if (match) {
      if (current.name || current.lines.length) sections.push(current)
      current = { name: match[1].toLowerCase().startsWith('product') ? 'Product Owner' : 'Other Agile Roles', lines: [] }
    } else if (line.trim()) {
      current.lines.push(line)
    }
    line = ''
  }
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i]
    if (char === '"') {
      if (quoted && source[i + 1] === '"') {
        line += '""'
        i += 1
        continue
      }
      quoted = !quoted
      line += char
      continue
    }
    if (char === '\n' && !quoted) pushLine()
    else if (char !== '\r') line += char
  }
  if (current.name || current.lines.length) sections.push(current)
  return sections.filter((section) => section.lines.length)
}

function rowsToJobs(name, csvText) {
  const table = parseCsv(csvText)
  if (!table.length) return []
  const headers = table[0].map((header, index) => header.trim() || `column_${index + 1}`)
  return table.slice(1).map((record) => {
    const fields = {}
    headers.forEach((header, index) => {
      fields[header] = (record[index] ?? '').trim()
    })
    return { tab: name || fields.Tab || fields.tab || 'Unspecified', fields }
  })
}

function embeddedSheets(text) {
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (start < 0 || end <= start) return null
  let data
  try {
    data = JSON.parse(text.slice(start, end + 1))
  } catch {
    return null
  }
  if (!data || !Array.isArray(data.ranges)) return null
  const sheets = data.ranges.filter((range) => range && typeof range.content === 'string' && range.sheet)
  return sheets.length ? sheets : null
}

function generatedAt(text) {
  const match = text.match(/^#\s*Generated:\s*(\d{4}-\d{2}-\d{2})\s+(\d{1,2}):(\d{2})\s*(AM|PM)\s*CT\s*$/im)
  if (!match) return new Date().toISOString()
  let hour = Number(match[2]) % 12
  if (match[4].toUpperCase() === 'PM') hour += 12
  const hh = String(hour).padStart(2, '0')
  return new Date(`${match[1]}T${hh}:${match[3]}:00-06:00`).toISOString()
}

export function snapshotFromText(text, sourceName) {
  const sheets = embeddedSheets(text)
  const jobs = sheets
    ? sheets.flatMap((sheet) => rowsToJobs(sheet.sheet, sheet.content))
    : (() => {
        const sections = splitSections(text)
        const named = sections.some((section) => section.name)
        const usable = named ? sections.filter((section) => section.name) : sections
        return usable.flatMap((section) => rowsToJobs(section.name, section.lines.join('\n')))
      })()
  return {
    updatedAt: generatedAt(text),
    source: sourceName,
    jobs,
  }
}

function main() {
  const input = process.argv[2]
  const output = process.argv[3] ?? path.resolve('data/jobs.json')
  if (!input) {
    console.error('Usage: npm run import:jobs -- <snapshot.csv|snapshot.txt> [data/jobs.json]')
    process.exit(1)
  }
  const text = readFileSync(input, 'utf8')
  const snapshot = snapshotFromText(text, path.basename(input))
  writeFileSync(output, `${JSON.stringify(snapshot, null, 2)}\n`)
  const tabs = snapshot.jobs.reduce((counts, job) => {
    counts[job.tab] = (counts[job.tab] ?? 0) + 1
    return counts
  }, {})
  console.log(`Wrote ${snapshot.jobs.length} roles to ${output}`)
  console.log(tabs)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main()
