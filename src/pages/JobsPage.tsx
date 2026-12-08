import { useEffect, useMemo, useState } from 'react'
import {
  type Filters,
  type Job,
  type SortKey,
  type Snapshot,
  categoryChart,
  filterJobs,
  kpis,
  normalizeSnapshot,
  sortJobs,
  topLocations,
} from '../jobs/normalize'

const emptyFilters: Filters = { q: '', category: '', work: '', location: '', tab: '', priority: '' }

function groupChanged(current: Job, previous?: Job) {
  if (!previous) return true
  return previous.portland !== current.portland || previous.workType !== current.workType || previous.location !== current.location
}

function groupLabel(job: Job) {
  const place = `${job.workType} · ${job.location}`
  return job.portland ? `Portland OR · ${place}` : place
}

type SortState = { key: SortKey; direction: 'asc' | 'desc' }

function formatUpdated(value: string | null) {
  if (!value) return 'Not loaded yet'
  const parsed = Date.parse(value)
  if (Number.isNaN(parsed)) return value
  return `${new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Chicago',
  }).format(new Date(parsed))} CT`
}

function jobsUrl() {
  const base = import.meta.env.BASE_URL
  return `${base}${base.endsWith('/') ? '' : '/'}jobs.json`
}

export function JobsPage() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [snapshot, setSnapshot] = useState<Snapshot>({ updatedAt: null, jobs: [] })
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [sort, setSort] = useState<SortState>({ key: 'default', direction: 'asc' })
  const [open, setOpen] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(jobsUrl(), { signal: controller.signal, cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error(`jobs.json returned ${response.status}`)
        return response.json()
      })
      .then((payload) => {
        setSnapshot(normalizeSnapshot(payload))
        setStatus('ready')
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setStatus('error')
      })
    return () => controller.abort()
  }, [])

  const tabs = useMemo(() => [...new Set(snapshot.jobs.map((job) => job.tab))].filter(Boolean), [snapshot.jobs])
  const categories = useMemo(
    () => [...new Set(snapshot.jobs.map((job) => job.category))].sort((a, b) => a.localeCompare(b)),
    [snapshot.jobs],
  )
  const locations = useMemo(
    () => [...new Set(snapshot.jobs.map((job) => job.location))].sort((a, b) => a.localeCompare(b)),
    [snapshot.jobs],
  )
  const visible = useMemo(
    () => sortJobs(filterJobs(snapshot.jobs, filters), sort.key, sort.direction),
    [snapshot.jobs, filters, sort],
  )
  const stats = kpis(snapshot.jobs)
  const filteredStats = kpis(visible)
  const bars = categoryChart(visible)
  const places = topLocations(visible)
  const maxPlace = Math.max(1, ...places.map((place) => place.count))
  const grouped = sort.key === 'default'

  function toggleSort(key: SortKey) {
    setSort((current) => {
      if (current.key !== key) return { key, direction: 'asc' }
      return { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
    })
  }

  return (
    <div className="pb-16">
      <section className="border-b border-line bg-navy text-[#f6f1e6]">
        <div className="wrap py-12">
          <p className="m-0 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#f0d48a]">Job openings</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h1 className="m-0 font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-none tracking-tight">
              Agile roles worth a look
            </h1>
            <p className="m-0 text-sm text-[#f6f1e6]/75">
              Last updated <time dateTime={snapshot.updatedAt ?? undefined}>{formatUpdated(snapshot.updatedAt)}</time>
            </p>
          </div>
          <p className="mt-4 max-w-2xl text-[#f6f1e6]/75">
            Roles posted in the last 48 hours. Product Owner listings and other Agile roles. Portland OR roles are listed first, then Texas, then Georgia, then the rest.
          </p>
        </div>
      </section>

      <div className="wrap mt-8 grid gap-8">
        {status === 'loading' ? <p className="text-muted">Loading the snapshot…</p> : null}
        {status === 'error' ? (
          <p className="card p-5 text-ink" role="alert">
            The openings file could not be loaded. Confirm that <code>data/jobs.json</code> is present and refresh the page.
          </p>
        ) : null}

        <section aria-label="Snapshot totals" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Kpi label="Total roles" value={String(stats.total)} note="Posted in the last 48 hours" />
          <Kpi label="Portland OR" value={String(stats.portland)} note="Priority Portland OR" />
          <Kpi label="Texas" value={String(stats.texas)} note="Priority Texas" />
          <Kpi label="Georgia" value={String(stats.georgia)} note="Priority Georgia" />
          <Kpi label="Remote / hybrid / on-site" value={`${stats.remote} / ${stats.hybrid} / ${stats.onsite}`} note="Workplace mix" />
          <Kpi label="Pay listed" value={String(stats.pay)} note="Roles with a salary or range" />
          <Kpi label="New this run" value={String(stats.fresh)} note="New since the last run" />
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <article className="card p-5">
            <h2 className="m-0 font-serif text-2xl">Roles by category</h2>
            <p className="m-0 mt-1 text-sm text-muted">Stacked by workplace. Counts follow the filters below.</p>
            {bars.length === 0 ? (
              <p className="mt-6 text-muted">No roles to chart yet.</p>
            ) : (
              <ul className="mt-5 grid gap-3">
                {bars.map((bar) => {
                  const total = bar.remote + bar.hybrid + bar.onsite + bar.other
                  return (
                    <li key={bar.category}>
                      <div className="mb-1 flex justify-between gap-3 text-sm">
                        <span>{bar.category}</span>
                        <span className="text-muted">{total}</span>
                      </div>
                      <div
                        className="bar-track"
                        role="img"
                        aria-label={`${bar.category}: ${bar.remote} remote, ${bar.hybrid} hybrid, ${bar.onsite} on-site, ${bar.other} other`}
                      >
                        <span className="bar-remote" style={{ width: `${(bar.remote / total) * 100}%` }} />
                        <span className="bar-hybrid" style={{ width: `${(bar.hybrid / total) * 100}%` }} />
                        <span className="bar-onsite" style={{ width: `${(bar.onsite / total) * 100}%` }} />
                        <span className="bar-other" style={{ width: `${(bar.other / total) * 100}%` }} />
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
            <p className="mt-4 flex flex-wrap gap-3 text-xs text-muted">
              <span className="inline-flex items-center gap-1"><i className="inline-block h-2 w-4 rounded-full bg-[#c6a15b]" /> Remote</span>
              <span className="inline-flex items-center gap-1"><i className="inline-block h-2 w-4 rounded-full bg-[#1d4e89]" /> Hybrid</span>
              <span className="inline-flex items-center gap-1"><i className="inline-block h-2 w-4 rounded-full bg-[#c47b4a]" /> On-site</span>
              <span className="inline-flex items-center gap-1"><i className="inline-block h-2 w-4 rounded-full bg-[#8d8374]" /> Other</span>
            </p>
          </article>
          <article className="card p-5">
            <h2 className="m-0 font-serif text-2xl">Top locations</h2>
            <p className="m-0 mt-1 text-sm text-muted">Up to eight places in the current result.</p>
            {places.length === 0 ? (
              <p className="mt-6 text-muted">No locations to chart yet.</p>
            ) : (
              <ul className="mt-5 grid gap-3">
                {places.map((place) => (
                  <li key={place.location}>
                    <div className="mb-1 flex justify-between gap-3 text-sm">
                      <span>{place.location}</span>
                      <span className="text-muted">{place.count}</span>
                    </div>
                    <div className="bar-track" role="img" aria-label={`${place.location}: ${place.count} roles`}>
                      <span className="bar-remote" style={{ width: `${(place.count / maxPlace) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </article>
        </section>

        <section className="card p-4 sm:p-5" aria-label="Role listings">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
            <label className="grid gap-1 text-sm xl:col-span-2">
              Search
              <input
                className="min-h-11 rounded-xl border border-line bg-paper px-3 text-ink"
                value={filters.q}
                onChange={(event) => setFilters({ ...filters, q: event.target.value })}
                placeholder="Title, company, summary"
                type="search"
              />
            </label>
            <Select
              label="Priority"
              value={filters.priority}
              onChange={(priority) => setFilters({ ...filters, priority })}
              options={['Portland OR', 'Other']}
            />
            <Select
              label="Source tab"
              value={filters.tab}
              onChange={(tab) => setFilters({ ...filters, tab })}
              options={tabs}
            />
            <Select
              label="Category"
              value={filters.category}
              onChange={(category) => setFilters({ ...filters, category })}
              options={categories}
            />
            <Select
              label="Work type"
              value={filters.work}
              onChange={(work) => setFilters({ ...filters, work })}
              options={['Remote', 'Hybrid', 'On-site', 'Other']}
            />
            <Select
              label="Location"
              value={filters.location}
              onChange={(location) => setFilters({ ...filters, location })}
              options={locations}
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
            <p className="m-0">
              Showing {filteredStats.total} of {stats.total}
              {filteredStats.total !== stats.total ? ` · ${filteredStats.remote} remote · ${filteredStats.hybrid} hybrid in view` : ''}
            </p>
            <button
              type="button"
              className="btn btn-line"
              onClick={() => {
                setFilters(emptyFilters)
                setSort({ key: 'default', direction: 'asc' })
              }}
            >
              Portland first
            </button>
          </div>

          <ul className="mt-4 grid gap-3 md:hidden">
            {visible.length === 0 ? (
              <li className="rounded-2xl border border-dashed border-line px-4 py-6 text-muted">
                {stats.total === 0
                  ? 'No openings are loaded. Replace data/jobs.json with a converted snapshot and reload.'
                  : 'Nothing matches these filters.'}
              </li>
            ) : (
              visible.map((job, index) => {
                const previous = visible[index - 1]
                const showGroup = grouped && groupChanged(job, previous)
                return (
                  <li key={job.key} className="rounded-2xl border border-line bg-paper p-4">
                    {showGroup ? (
                      <p className="m-0 mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-gold">
                        {groupLabel(job)}
                      </p>
                    ) : null}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="m-0 text-lg">
                        {job.url ? <a href={job.url}>{job.title}</a> : job.title}
                      </h3>
                      {job.isNew ? <span className="badge badge-remote">New</span> : null}
                    </div>
                    <p className="m-0 mt-1 text-sm text-muted">
                      {job.company || 'Company not listed'} · {job.category}
                    </p>
                    <p className="m-0 mt-2 flex flex-wrap gap-2">
                      <span className={`badge ${job.workType === 'Remote' ? 'badge-remote' : ''}`}>{job.workType}</span>
                      <span className="badge">{job.location}</span>
                    </p>
                    <p className="m-0 mt-3 text-sm">
                      <strong>Pay. </strong>
                      {job.salary || 'Not listed'}
                    </p>
                    <button type="button" className="btn btn-line mt-3 px-3 py-1" aria-expanded={open === job.key} onClick={() => setOpen((current) => (current === job.key ? null : job.key))}>
                      {open === job.key ? 'Hide summary' : 'Summary'}
                    </button>
                    {open === job.key ? (
                      <div className="mt-3 grid gap-2 text-sm">
                        <p className="m-0 whitespace-pre-wrap">{job.summary || 'No summary was included for this role.'}</p>
                        <p className="m-0 text-muted">
                          Posted {job.postedLabel || 'date not listed'} · {job.tab}
                          {job.url ? (
                            <>
                              {' '}
                              · <a href={job.url}>LinkedIn job</a>
                            </>
                          ) : null}
                        </p>
                      </div>
                    ) : null}
                  </li>
                )
              })
            )}
          </ul>
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="job-table">
              <caption className="sr-only">
                Agile job openings. Default order is Portland, OR first, then remote, hybrid, and on-site, grouped by location.
              </caption>
              <thead>
                <tr>
                  <SortHeader label="Role" sortKey="title" sort={sort} onSort={toggleSort} />
                  <SortHeader label="Company" sortKey="company" sort={sort} onSort={toggleSort} />
                  <SortHeader label="Category" sortKey="category" sort={sort} onSort={toggleSort} />
                  <SortHeader label="Location" sortKey="location" sort={sort} onSort={toggleSort} />
                  <SortHeader label="Work" sortKey="work" sort={sort} onSort={toggleSort} />
                  <SortHeader label="Pay" sortKey="salary" sort={sort} onSort={toggleSort} />
                  <th scope="col">Details</th>
                </tr>
              </thead>
              <tbody>
                {visible.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-muted">
                      {stats.total === 0
                        ? 'No openings are loaded. Replace data/jobs.json with a converted snapshot and reload. The README explains the one-file refresh.'
                        : 'Nothing matches these filters.'}
                    </td>
                  </tr>
                ) : (
                  visible.map((job, index) => {
                    const previous = visible[index - 1]
                    const showGroup = grouped && groupChanged(job, previous)
                    return (
                      <JobRows
                        key={job.key}
                        job={job}
                        showGroup={showGroup}
                        expanded={open === job.key}
                        onToggle={() => setOpen((current) => (current === job.key ? null : job.key))}
                      />
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

function Kpi({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <article className="card p-4">
      <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold">{label}</p>
      <p className="m-0 mt-2 font-serif text-4xl tracking-tight">{value}</p>
      <p className="m-0 mt-1 text-sm text-muted">{note}</p>
    </article>
  )
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <label className="grid gap-1 text-sm">
      {label}
      <select
        className="min-h-11 rounded-xl border border-line bg-paper px-3 text-ink"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

function SortHeader({
  label,
  sortKey,
  sort,
  onSort,
}: {
  label: string
  sortKey: SortKey
  sort: SortState
  onSort: (key: SortKey) => void
}) {
  const active = sort.key === sortKey
  return (
    <th scope="col" aria-sort={active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}>
      <button type="button" onClick={() => onSort(sortKey)}>
        {label}
        {active ? (sort.direction === 'asc' ? ' ↑' : ' ↓') : ''}
      </button>
    </th>
  )
}

function JobRows({
  job,
  showGroup,
  expanded,
  onToggle,
}: {
  job: Job
  showGroup: boolean
  expanded: boolean
  onToggle: () => void
}) {
  return (
    <>
      {showGroup ? (
        <tr className="group-row">
          <td colSpan={7}>
            {groupLabel(job)}
          </td>
        </tr>
      ) : null}
      <tr>
        <th scope="row" className="font-semibold">
          {job.url ? (
            <a href={job.url} className="text-ink">
              {job.title}
            </a>
          ) : (
            job.title
          )}
          {job.isNew ? <span className="badge badge-remote ml-2">New</span> : null}
        </th>
        <td>{job.company || '—'}</td>
        <td>{job.category}</td>
        <td>{job.location}</td>
        <td>
          <span className={`badge ${job.workType === 'Remote' ? 'badge-remote' : ''}`}>{job.workType}</span>
        </td>
        <td>{job.salary || 'Not listed'}</td>
        <td>
          <button type="button" className="btn btn-line px-3 py-1" aria-expanded={expanded} onClick={onToggle}>
            {expanded ? 'Hide' : 'Summary'}
          </button>
        </td>
      </tr>
      {expanded ? (
        <tr>
          <td colSpan={7} className="bg-chip">
            <div className="grid gap-3 py-1">
              <p className="m-0">
                <strong>Pay. </strong>
                {job.salary || 'Not listed in the snapshot.'}
              </p>
              <p className="m-0 whitespace-pre-wrap">
                <strong>Summary. </strong>
                {job.summary || 'No summary was included for this role.'}
              </p>
              <p className="m-0 text-sm text-muted">
                Posted {job.postedLabel || 'date not listed'} · Source tab: {job.tab}
                {job.url ? (
                  <>
                    {' '}
                    · <a href={job.url}>Open the LinkedIn job</a>
                  </>
                ) : null}
              </p>
              {job.extras.length ? (
                <dl className="m-0 grid gap-1 text-sm">
                  {job.extras.map((extra) => (
                    <div key={extra.label} className="grid grid-cols-[10rem_1fr] gap-2">
                      <dt className="text-muted">{extra.label}</dt>
                      <dd className="m-0">{extra.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </td>
        </tr>
      ) : null}
    </>
  )
}
