import { skills } from '../data/profile'

function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="font-mono text-sm text-accent">What I work with</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Skills &amp; Tech Stack
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.group}
              className="rounded-2xl border border-surface-3 bg-surface-2/60 p-6 transition-colors hover:border-accent/40"
            >
              <h3 className="mb-4 font-semibold text-ink">{group.group}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-surface-3 bg-surface-3/40 px-2.5 py-1 text-xs font-medium text-ink-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
