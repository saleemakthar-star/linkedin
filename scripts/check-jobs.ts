import assert from 'node:assert/strict'
import { snapshotFromText } from './import-jobs.mjs'
import { filterJobs, kpis, normalizeSnapshot, sortJobs } from '../src/jobs/normalize.ts'

const csv = `Product Owner
Job ID,Title,Company,Location,Workplace Type,Salary,Summary,Posted,Extra Note
438291001,Product Owner,Northwind Bank,"Dallas, TX",Remote,"$140,000 - $170,000","Owns the lending backlog.
Works with compliance.",Today,Keep this column
438291002,Technical Product Owner,Harbor Mutual,"Austin, TX",Hybrid,,Platform backlog for claims,3 days ago,Second row

Other Agile Roles
Job ID,Title,Company,Location,Workplace Type,Salary,Summary,Posted
550011223,Scrum Master,Lakeshore,Remote,Remote,$120000,Facilitates two squads,2 hours ago
550011224,Program Manager,Fieldstone,"Plano, TX",Hybrid,"$160k+",Cross-account delivery,Nov 1 2020
550011225,Senior Product Manager,Fieldstone,"Chicago, IL",On-site,,Roadmap ownership,yesterday
550011226,Project Manager,Fieldstone,"Chicago, IL",On-site,Not listed,Implementation plan,Just posted
`

const imported = snapshotFromText(csv, 'fixture.csv')
assert.equal(imported.jobs.length, 6)
assert.equal(imported.jobs[0].tab, 'Product Owner')
assert.equal(imported.jobs[2].tab, 'Other Agile Roles')
assert.equal(imported.jobs[0].fields['Extra Note'], 'Keep this column')
assert.match(imported.jobs[0].fields.Summary, /compliance/)

const snapshot = normalizeSnapshot(imported, '2026-11-28T18:00:00.000Z')
assert.equal(snapshot.jobs[0].category, 'Product Owner')
assert.equal(snapshot.jobs[0].workType, 'Remote')
assert.equal(snapshot.jobs[0].isNew, true)
assert.equal(snapshot.jobs[0].url, 'https://www.linkedin.com/jobs/view/438291001/')
assert.equal(snapshot.jobs[1].salary, '')
assert.equal(snapshot.jobs[2].category, 'Scrum Master')
assert.equal(snapshot.jobs[2].isNew, true)
assert.equal(snapshot.jobs[3].category, 'Program Manager')
assert.equal(snapshot.jobs[4].category, 'Product Manager')
assert.equal(snapshot.jobs[4].workType, 'On-site')
assert.equal(snapshot.jobs[5].isNew, true)
assert.equal(snapshot.jobs[0].extras.some((extra) => extra.label === 'Extra Note'), true)

const ordered = sortJobs(snapshot.jobs, 'default', 'asc')
assert.deepEqual(
  ordered.map((job) => job.workType),
  ['Remote', 'Remote', 'Hybrid', 'Hybrid', 'On-site', 'On-site'],
)
assert.equal(ordered[0].location <= ordered[1].location, true)

const filtered = filterJobs(snapshot.jobs, {
  q: 'fieldstone',
  category: '',
  work: 'Hybrid',
  location: '',
  tab: 'Other Agile Roles',
  priority: '',
})
assert.equal(filtered.length, 1)
assert.equal(filtered[0].title, 'Program Manager')

const stats = kpis(snapshot.jobs)
assert.equal(stats.total, 6)
assert.equal(stats.remote, 2)
assert.equal(stats.hybrid, 2)
assert.equal(stats.pay, 3)
assert.equal(stats.fresh, 3)

const portland = normalizeSnapshot(
  {
    updatedAt: '2026-11-28T18:00:00.000Z',
    jobs: [
      { tab: 'Other Agile Roles', fields: { Title: 'Remote Scrum Master', 'Work Type': 'Remote', Location: 'United States', Priority: 'Other', 'Role Category': 'Scrum Master' } },
      { tab: 'Other Agile Roles', fields: { Title: 'Portland Program Manager', 'Work Type': 'On-site', Location: 'Portland, OR', Priority: 'Portland OR', 'Role Category': 'Program Manager' } },
      { tab: 'Product Owner', fields: { Title: 'Portland Product Owner', 'Work Type': 'Hybrid', Location: 'Portland, OR', Priority: 'Portland OR', 'Role Category': 'Product Owner' } },
    ],
  },
  '2026-11-28T18:00:00.000Z',
)
const portlandOrder = sortJobs(portland.jobs, 'default', 'asc').map((job) => job.title)
assert.deepEqual(portlandOrder, ['Portland Product Owner', 'Portland Program Manager', 'Remote Scrum Master'])
assert.equal(kpis(portland.jobs).portland, 2)
const metro = normalizeSnapshot({
  jobs: [
    { tab: 'Other Agile Roles', fields: { Title: 'Beaverton TPM', 'Work Type': 'On-site', Location: 'Beaverton, OR', Priority: 'Other', 'Role Category': 'Program Manager' } },
    { tab: 'Other Agile Roles', fields: { Title: 'Vancouver TPM', 'Work Type': 'On-site', Location: 'Vancouver, WA', Priority: 'Other', 'Role Category': 'Program Manager' } },
    { tab: 'Other Agile Roles', fields: { Title: 'Seattle TPM', 'Work Type': 'Hybrid', Location: 'Seattle, WA', Priority: 'Other', 'Role Category': 'Program Manager' } },
  ],
})
assert.equal(kpis(metro.jobs).portland, 2)
assert.equal(metro.jobs.find((job) => job.title === 'Seattle TPM')?.portland, false)
assert.equal(kpis(portland.jobs).onsite, 1)
const onlyPortland = filterJobs(portland.jobs, { q: '', category: '', work: '', location: '', tab: '', priority: 'Portland OR' })
assert.equal(onlyPortland.length, 2)

const run = normalizeSnapshot({
  updatedAt: '2026-11-28T22:30:00.000Z',
  jobs: [
    { tab: 'Product Owner', fields: { Title: 'Seen now', 'Posted date': '2026-11-27 (1 day ago)', 'First seen': '2026-11-28 4:30 PM CT' } },
    { tab: 'Product Owner', fields: { Title: 'Seen earlier today', 'Posted date': '2026-11-28 (2 hours ago)', 'First seen': '2026-11-28 1:35 PM CT' } },
    { tab: 'Product Owner', fields: { Title: 'Seen yesterday', 'Posted date': '2026-11-27 (1 day ago)', 'First seen': '2026-11-27 1:35 PM CT' } },
  ],
})
assert.equal(kpis(run.jobs).fresh, 1)
assert.equal(run.jobs[0].isNew, true)
assert.equal(run.jobs[1].isNew, false)
assert.equal(run.jobs[2].isNew, false)

const marked = normalizeSnapshot({
  updatedAt: '2026-12-05T15:32:00.000Z',
  jobs: [
    { tab: 'Product Owner', fields: { Title: 'Carried in', 'First seen': '2026-12-02 9:32 AM CT', 'New this run': 'yes' } },
  ],
})
assert.equal(marked.jobs[0].isNew, true)
assert.equal(marked.jobs[0].extras.some((extra) => extra.label === 'New this run'), false)

console.log('job snapshot checks passed')
