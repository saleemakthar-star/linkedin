export const CATEGORIES = [
  'Product Owner',
  'Scrum Master',
  'Program Manager',
  'Product Manager',
  'Project Manager',
] as const

export type WorkType = 'Remote' | 'Hybrid' | 'On-site' | 'Other'

export type Job = {
  key: string
  id: string
  title: string
  company: string
  location: string
  workType: WorkType
  category: string
  salary: string
  summary: string
  postedLabel: string
  isNew: boolean
  tab: string
  priority: string
  portland: boolean
  url: string
  extras: { label: string; value: string }[]
}

export type Snapshot = {
  updatedAt: string | null
  jobs: Job[]
}

const TITLE_KEYS = ['title', 'jobtitle', 'role', 'position', 'name']
const COMPANY_KEYS = ['company', 'companyname', 'employer', 'organization', 'hiringcompany']
const LOCATION_KEYS = ['location', 'joblocation', 'city', 'place']
const WORK_KEYS = ['worktype', 'workplacetype', 'workplace', 'remotetype', 'onsitetype', 'locationtype', 'workmode']
const CATEGORY_KEYS = ['category', 'rolecategory', 'jobcategory', 'function', 'rolefamily']
const SALARY_KEYS = ['salary', 'pay', 'compensation', 'salaryrange', 'payrange', 'basepay', 'listedpay']
const SUMMARY_KEYS = ['summary', 'description', 'snippet', 'details', 'about', 'jobdescription', 'overview']
const POSTED_KEYS = ['posted', 'postedat', 'posteddate', 'date', 'listed', 'age', 'postedago', 'datetime']
const ID_KEYS = ['id', 'jobid', 'linkedinid', 'linkedinjobid', 'jobpostingid']
const URL_KEYS = ['url', 'link', 'joburl', 'applyurl', 'linkedinurl', 'directlink']
const TAB_KEYS = ['tab', 'sourcetab', 'sheet', 'group']
const PRIORITY_KEYS = ['priority']
const NEW_RUN_KEYS = ['newthisrun']

const CONSUMED = new Set([
  ...TITLE_KEYS,
  ...COMPANY_KEYS,
  ...LOCATION_KEYS,
  ...WORK_KEYS,
  ...CATEGORY_KEYS,
  ...SALARY_KEYS,
  ...SUMMARY_KEYS,
  ...POSTED_KEYS,
  ...ID_KEYS,
  ...URL_KEYS,
  ...TAB_KEYS,
  ...PRIORITY_KEYS,
  ...NEW_RUN_KEYS,
])

function normKey(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '')
}

function asRecord(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  const record: Record<string, string> = {}
  for (const [key, raw] of Object.entries(value)) {
    if (raw == null) continue
    record[key] = String(raw).trim()
  }
  return record
}

function pick(fields: Record<string, string>, names: string[]) {
  const map = new Map<string, string>()
  for (const [key, value] of Object.entries(fields)) map.set(normKey(key), value)
  for (const name of names) {
    const value = map.get(name)
    if (value) return value
  }
  return ''
}

function classifyWork(raw: string, location: string): WorkType {
  const primary = raw.trim().toLowerCase()
  if (primary.startsWith('hybrid')) return 'Hybrid'
  if (primary.startsWith('remote')) return 'Remote'
  if (/^on-?site/.test(primary)) return 'On-site'
  const text = `${raw} ${location}`.toLowerCase()
  if (text.includes('hybrid')) return 'Hybrid'
  if (text.includes('remote')) return 'Remote'
  if (/on-?site|in office|in-office/.test(text)) return 'On-site'
  return 'Other'
}

function knownCategory(text: string) {
  if (/product\s*owner/i.test(text)) return 'Product Owner'
  if (/scrum\s*master/i.test(text)) return 'Scrum Master'
  if (/program(?:me)?\s*manager/i.test(text)) return 'Program Manager'
  if (/product\s*manager/i.test(text)) return 'Product Manager'
  if (/project\s*manager/i.test(text)) return 'Project Manager'
  return ''
}

function classifyCategory(explicit: string, title: string, tab: string) {
  return (
    knownCategory(explicit) ||
    knownCategory(title) ||
    knownCategory(tab) ||
    explicit ||
    (tab === 'Product Owner' ? 'Product Owner' : 'Other')
  )
}

function parseCalendarDay(value: string) {
  if (!value || /ago|today|yesterday|hour|minute/i.test(value)) return null
  const parsed = Date.parse(value)
  if (Number.isNaN(parsed)) return null
  return new Date(parsed).toISOString().slice(0, 10)
}

export function isNewPosting(posted: string, updatedAt: string | null) {
  const text = posted.trim().toLowerCase()
  if (!text) return false
  if (/^(today|just now|just posted|new)$/.test(text) || /\btoday\b/.test(text)) return true
  if (/(minute|minutes|min|mins|hour|hours|hr|hrs)\s+ago/.test(text)) return true
  if (/^posted\s+today$/.test(text)) return true
  const postedDay = parseCalendarDay(posted)
  if (!postedDay || !updatedAt) return false
  const updated = Date.parse(updatedAt)
  if (Number.isNaN(updated)) return false
  return postedDay === new Date(updated).toISOString().slice(0, 10)
}

function centralStamp(value: string) {
  const match = value.match(/(\d{4}-\d{2}-\d{2})\s+(\d{1,2}):(\d{2})\s*(AM|PM)\s*CT/i)
  if (!match) return null
  let hour = Number(match[2]) % 12
  if (match[4].toUpperCase() === 'PM') hour += 12
  const hh = String(hour).padStart(2, '0')
  return new Date(`${match[1]}T${hh}:${match[3]}:00-06:00`).toISOString()
}

export function isNewThisRun(posted: string, updatedAt: string | null, firstSeen: string) {
  const seen = firstSeen.trim()
  if (seen) {
    const seenAt = centralStamp(seen)
    if (!seenAt || !updatedAt) return false
    return seenAt === updatedAt
  }
  return isNewPosting(posted, updatedAt)
}

export function hasPay(salary: string) {
  const text = salary.trim().toLowerCase()
  if (!text) return false
  return !/^(n\/a|na|not listed|none|unspecified|tbd|unknown|-|—|–)$/.test(text)
}

function isPortlandMetro(priority: string, location: string) {
  if (/portland/i.test(priority)) return true
  return /\bportland\b|\bbeaverton\b|\bhillsboro\b|vancouver,\s*wa\b|\bvancouver\s+wa\b/i.test(location)
}

function linkedInUrl(id: string, url: string) {
  if (/^https?:\/\//i.test(url)) return url
  const numeric = (id || url).replace(/\D/g, '')
  if (numeric.length >= 6) return `https://www.linkedin.com/jobs/view/${numeric}/`
  return ''
}

function jobFromFields(fields: Record<string, string>, tab: string, index: number): Job {
  const title = pick(fields, TITLE_KEYS) || 'Untitled role'
  const company = pick(fields, COMPANY_KEYS)
  const location = pick(fields, LOCATION_KEYS)
  const workRaw = pick(fields, WORK_KEYS)
  const categoryRaw = pick(fields, CATEGORY_KEYS)
  const salary = pick(fields, SALARY_KEYS)
  const summary = pick(fields, SUMMARY_KEYS)
  const postedLabel = pick(fields, POSTED_KEYS)
  const id = pick(fields, ID_KEYS)
  const urlField = pick(fields, URL_KEYS)
  const priority = pick(fields, PRIORITY_KEYS)
  const rowTab = pick(fields, TAB_KEYS) || tab || 'Unspecified'
  const extras = Object.entries(fields)
    .filter(([key, value]) => value && !CONSUMED.has(normKey(key)) && normKey(key) !== 'tab')
    .map(([label, value]) => ({ label, value }))
  return {
    key: `${rowTab}-${id || index}-${title}`,
    id,
    title,
    company,
    location: location || 'Unspecified',
    workType: classifyWork(workRaw, location),
    category: classifyCategory(categoryRaw, title, rowTab),
    salary,
    summary,
    postedLabel,
    isNew: false,
    tab: rowTab,
    priority,
    portland: isPortlandMetro(priority, location),
    url: linkedInUrl(id, urlField),
    extras,
  }
}

export function normalizeSnapshot(input: unknown, updatedAtOverride?: string | null): Snapshot {
  const root = input && typeof input === 'object' && !Array.isArray(input) ? (input as Record<string, unknown>) : {}
  const updatedAt =
    updatedAtOverride ??
    (typeof root.updatedAt === 'string' ? root.updatedAt : null)
  const rows = Array.isArray(input) ? input : Array.isArray(root.jobs) ? root.jobs : []
  const jobs = rows.map((row, index) => {
    const obj = row && typeof row === 'object' ? (row as Record<string, unknown>) : {}
    const tab = typeof obj.tab === 'string' ? obj.tab : ''
    const nested = obj.fields && typeof obj.fields === 'object' ? asRecord(obj.fields) : {}
    const fields = Object.keys(nested).length ? nested : asRecord(obj)
    const job = jobFromFields(fields, tab, index)
    const firstSeen = fields['First seen'] ?? ''
    const markedNew = /^(yes|true|1)$/i.test(fields['New this run'] ?? '')
    job.isNew = markedNew || isNewThisRun(job.postedLabel, updatedAt, firstSeen)
    return job
  })
  return { updatedAt, jobs }
}

export type Filters = {
  q: string
  category: string
  work: string
  location: string
  tab: string
  priority: string
}

export type SortKey = 'default' | 'title' | 'company' | 'location' | 'work' | 'category' | 'salary' | 'posted'

const WORK_RANK: Record<WorkType, number> = { Remote: 0, Hybrid: 1, 'On-site': 2, Other: 3 }

export function filterJobs(jobs: Job[], filters: Filters) {
  const query = filters.q.trim().toLowerCase()
  return jobs.filter((job) => {
    if (filters.category && job.category !== filters.category) return false
    if (filters.work && job.workType !== filters.work) return false
    if (filters.location && job.location !== filters.location) return false
    if (filters.tab && job.tab !== filters.tab) return false
    if (filters.priority === 'Portland OR' && !job.portland) return false
    if (filters.priority === 'Other' && job.portland) return false
    if (!query) return true
    const haystack = [job.title, job.company, job.location, job.summary, job.category, job.salary, job.tab]
      .join(' ')
      .toLowerCase()
    return haystack.includes(query)
  })
}

export function sortJobs(jobs: Job[], sort: SortKey, direction: 'asc' | 'desc') {
  const list = [...jobs]
  const factor = direction === 'desc' ? -1 : 1
  list.sort((a, b) => {
    if (sort === 'default') {
      return (
        regionRank(a.priority) - regionRank(b.priority) ||
        WORK_RANK[a.workType] - WORK_RANK[b.workType] ||
        a.location.localeCompare(b.location) ||
        a.title.localeCompare(b.title)
      )
    }
    const left = sortValue(a, sort)
    const right = sortValue(b, sort)
    return left.localeCompare(right, undefined, { numeric: true, sensitivity: 'base' }) * factor
  })
  return list
}

function sortValue(job: Job, sort: SortKey) {
  if (sort === 'title') return job.title
  if (sort === 'company') return job.company
  if (sort === 'location') return job.location
  if (sort === 'work') return job.workType
  if (sort === 'category') return job.category
  if (sort === 'salary') return job.salary
  return job.postedLabel
}

function regionRank(priority: string) {
  if (/portland/i.test(priority)) return 0
  if (priority === 'Texas') return 1
  if (priority === 'Georgia') return 2
  return 3
}

export function kpis(jobs: Job[]) {
  return {
    total: jobs.length,
    remote: jobs.filter((job) => job.workType === 'Remote').length,
    hybrid: jobs.filter((job) => job.workType === 'Hybrid').length,
    onsite: jobs.filter((job) => job.workType === 'On-site').length,
    portland: jobs.filter((job) => job.priority === 'Portland OR' || job.portland).length,
    texas: jobs.filter((job) => job.priority === 'Texas').length,
    georgia: jobs.filter((job) => job.priority === 'Georgia').length,
    pay: jobs.filter((job) => hasPay(job.salary)).length,
    fresh: jobs.filter((job) => job.isNew).length,
  }
}

export function categoryChart(jobs: Job[]) {
  const names = [...CATEGORIES] as string[]
  for (const job of jobs) {
    if (!names.includes(job.category)) names.push(job.category)
  }
  return names
    .map((category) => {
      const rows = jobs.filter((job) => job.category === category)
      return {
        category,
        remote: rows.filter((job) => job.workType === 'Remote').length,
        hybrid: rows.filter((job) => job.workType === 'Hybrid').length,
        onsite: rows.filter((job) => job.workType === 'On-site').length,
        other: rows.filter((job) => job.workType === 'Other').length,
      }
    })
    .filter((row) => row.remote + row.hybrid + row.onsite + row.other > 0)
}

export function topLocations(jobs: Job[], limit = 8) {
  const counts = new Map<string, number>()
  for (const job of jobs) counts.set(job.location, (counts.get(job.location) ?? 0) + 1)
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([location, count]) => ({ location, count }))
}
