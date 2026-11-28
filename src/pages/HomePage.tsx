import { Link } from 'react-router-dom'
import { Portrait } from '../components/Portrait'
import { DisciplineIcon, PillarIcon } from '../components/Icons'
import {
  LINKEDIN_URL,
  RESUME_HREF,
  agileCerts,
  disciplines,
  education,
  jsonLd,
  openTo,
  otherCerts,
  pillars,
  roles,
  skills,
  strengths,
  summary,
  tools,
} from '../content'

export function HomePage() {
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <section
        className="hero"
        style={{ ['--hero-banner' as string]: `url(${import.meta.env.BASE_URL}banner.png)` }}
      >
        <div className="hero-inner">
          <div className="who">
            <p className="m-0 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#f0d48a]">
              IT Program Manager · Agile delivery
            </p>
            <h1 className="m-0 mt-2 font-serif text-[clamp(2rem,4.6vw,4.4rem)] leading-[0.95] font-medium tracking-tight">
              Saleem Akhtar Mohammed
            </h1>
            <p className="m-0 mt-3 text-sm text-[#f6f1e6]/80">Frisco, Texas · Dallas–Fort Worth</p>
          </div>
          <div className="portrait-wrap">
            <Portrait />
          </div>
          <div className="hero-copy">
            <p className="m-0 max-w-xl font-serif text-[clamp(1.35rem,2.4vw,2rem)] leading-snug text-[#f6f1e6]">
              Technology Delivery Leader
            </p>
            <p className="m-0 mt-2 text-[#f0d48a]">Program Management · ITSM · Agile · Cloud · AI</p>
            <p className="m-0 mt-3 max-w-xl text-[#f6f1e6]/75">
              Currently delivering technology programs for Freddie Mac through Hexaware.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a className="btn btn-gold" href={LINKEDIN_URL}>
                LinkedIn profile
              </a>
              <a className="btn btn-ghost" href={RESUME_HREF} download>
                Download resume
              </a>
              <Link className="btn btn-ghost" to="/jobs">
                Role dashboard
              </Link>
            </div>
          </div>
          <ul className="pillars">
            {pillars.map((pillar) => (
              <li key={pillar.id} className="pillar">
                <span className="text-[#f0d48a]">
                  <PillarIcon id={pillar.id} />
                </span>
                <span>
                  <strong>{pillar.label}</strong>
                  <span>{pillar.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="discipline-bar">
          <ul>
            {disciplines.map((item, index) => (
              <li key={item} className="inline-flex items-center gap-2">
                <DisciplineIcon index={index} className="hidden sm:block" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow">01 — About</p>
            <h2 className="section-title">Delivery leadership for programs that stay in production.</h2>
            <div className="mt-5 grid gap-4">
              {summary.map((paragraph) => (
                <p key={paragraph} className="prose-copy m-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <dl className="card grid content-start gap-0 p-2">
            {[
              ['Now', 'Hexaware · Freddie Mac account'],
              ['Since', 'February 2024'],
              ['Prior', 'Deloitte · IT Services Lead · through July 2023'],
              ['Based', 'Frisco, Texas · Dallas–Fort Worth'],
              ['Degrees', 'MCA and MBA, Osmania University'],
              ['Agile credentials', 'CSM and CSPO'],
            ].map(([label, value]) => (
              <div key={label} className="border-b border-line px-4 py-3 last:border-b-0">
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold">{label}</dt>
                <dd className="m-0 mt-1 text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="path" className="scroll-mt-24 py-4 pb-16">
        <div className="wrap">
          <p className="eyebrow">02 — Career timeline</p>
          <h2 className="section-title">From infrastructure leadership to the Freddie Mac account.</h2>
          <ol className="mt-8 grid gap-4">
            {roles.map((role) => (
              <li key={role.org} className="card grid gap-3 p-5 md:grid-cols-[7rem_1fr]">
                <p className="m-0 font-serif text-2xl text-gold">{role.start}</p>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="m-0 font-serif text-2xl tracking-tight">{role.title}</h3>
                    <p className="m-0 text-sm text-muted">{role.when}</p>
                  </div>
                  <p className="m-0 mt-1 font-medium">
                    {role.org}
                    <span className="text-muted"> · {role.place}</span>
                  </p>
                  <ul className="mt-3 grid gap-2 pl-4 text-[0.98rem] leading-relaxed">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="outcomes" className="scroll-mt-24 py-4 pb-16">
        <div className="wrap">
          <p className="eyebrow">03 — Experience highlights</p>
          <h2 className="section-title">What the roles were accountable for.</h2>
          <p className="prose-copy mt-4 max-w-3xl">
            These are the signature strengths and tools from the current resume.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {strengths.map((item) => (
              <article key={item.name} className="card p-5">
                <h3 className="m-0 font-serif text-2xl tracking-tight">{item.name}</h3>
                <p className="prose-copy m-0 mt-2">{item.note}</p>
              </article>
            ))}
          </div>
          <ul className="mt-4 flex flex-wrap gap-2 p-0">
            {tools.map((tool) => (
              <li key={tool} className="badge list-none">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 py-4 pb-16">
        <div className="wrap">
          <p className="eyebrow">04 — Skills matrix</p>
          <h2 className="section-title">Capabilities used in delivery, not a scored rubric.</h2>
          <p className="prose-copy mt-4 max-w-3xl">
            Each row is a practice area from the delivery record. Certifications are listed in the next section, on their own.
          </p>
          <div className="card mt-8 overflow-x-auto">
            <table className="matrix">
              <caption className="sr-only">Skills and the context they come from</caption>
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Capability</th>
                  <th scope="col">Context</th>
                </tr>
              </thead>
              <tbody>
                {skills.map((skill) => (
                  <tr key={skill.name}>
                    <td className="whitespace-nowrap text-sm font-semibold text-gold">{skill.group}</td>
                    <th scope="row" className="text-base font-semibold normal-case tracking-normal text-ink">
                      {skill.name}
                    </th>
                    <td className="text-muted">{skill.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="credentials" className="scroll-mt-24 py-4 pb-16">
        <div className="wrap">
          <p className="eyebrow">05 — Certifications</p>
          <h2 className="section-title">CSM, CSPO, ITIL Expert, and Azure Administrator Associate.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {agileCerts.map((cert) => (
              <article key={cert.name} className="card p-5">
                <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold">Agile credential</p>
                <h3 className="m-0 mt-2 font-serif text-2xl tracking-tight">{cert.name}</h3>
                <p className="m-0 mt-2 text-muted">
                  {cert.issuer}
                  <br />
                  {cert.detail}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {otherCerts.map((cert) => (
              <article key={cert.name} className="rounded-2xl border border-line bg-card px-4 py-3">
                <h3 className="m-0 text-base">{cert.name}</h3>
                <p className="m-0 mt-1 text-sm text-muted">
                  {cert.issuer} · {cert.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="scroll-mt-24 py-4 pb-20">
        <div className="wrap">
          <p className="eyebrow">06 — Education</p>
          <h2 className="section-title">MCA at Osmania University, with an MBA from the same school.</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {education.map((item) => (
              <article key={item.credential} className={`card p-5 ${item.featured ? 'ring-1 ring-[var(--gold-bright)]' : ''}`}>
                <h3 className="m-0 font-serif text-2xl tracking-tight">{item.credential}</h3>
                <p className="m-0 mt-2">
                  {item.school}
                  <span className="text-muted"> · {item.focus}</span>
                </p>
              </article>
            ))}
          </div>
          <article className="card mt-4 p-5">
            <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold">Open to</p>
            <p className="m-0 mt-2">{openTo.titles.join(' · ')}</p>
            <p className="m-0 mt-2 text-sm text-muted">
              {openTo.locations.join(' · ')} · {openTo.types.join(' · ')}
            </p>
            <p className="m-0 mt-2 text-sm text-muted">{openTo.note}</p>
          </article>
          <div className="card mt-8 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="m-0 font-serif text-2xl">Connect on LinkedIn</h3>
              <p className="prose-copy m-0 mt-1">The only contact published here is the LinkedIn profile.</p>
            </div>
            <a className="btn btn-gold" href={LINKEDIN_URL}>
              linkedin.com/in/saleemakhtar-it
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
