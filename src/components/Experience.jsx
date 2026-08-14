import { experience } from '../data/profile'

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="font-mono text-sm text-accent">Where I&apos;ve worked</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Experience
          </h2>
        </div>

        <div className="relative border-l-2 border-surface-3 pl-8">
          {experience.map((job) => (
            <div key={job.company} className="relative mb-12 last:mb-0">
              <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-surface" />
              <div className="rounded-2xl border border-surface-3 bg-surface-2/60 p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-ink">{job.role}</h3>
                  <span className="font-mono text-sm text-ink-dim">{job.period}</span>
                </div>
                <p className="mt-1 text-accent-2">
                  {job.company} · {job.location}
                </p>
                <p className="mt-4 text-ink-muted">{job.summary}</p>
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
