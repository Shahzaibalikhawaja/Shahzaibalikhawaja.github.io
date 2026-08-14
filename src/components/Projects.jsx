import { useState } from 'react'
import { projects } from '../data/profile'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'flagship', label: 'Flagship' },
  { id: 'client', label: 'Client Work' },
  { id: 'personal', label: 'Personal' },
]

const categoryLabel = {
  flagship: 'Flagship',
  client: 'Client Work',
  personal: 'Personal',
}

function ProjectCard({ project, featured = false }) {
  const hasGithub = Boolean(project.links.github)

  return (
    <article
      className={`group flex flex-col rounded-2xl border border-surface-3 bg-surface-2/60 p-6 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5 ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-ink">{project.title}</h3>
        <span className="shrink-0 rounded-md border border-surface-3 bg-surface-3/40 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-ink-dim">
          {categoryLabel[project.category]}
        </span>
      </div>

      <p className="text-sm font-medium text-accent-2">{project.tagline}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
        {project.description}
      </p>

      {featured && project.highlights?.length > 0 && (
        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-ink-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-surface-3 bg-surface-3/40 px-2 py-0.5 font-mono text-[11px] text-ink-dim"
          >
            {tech}
          </span>
        ))}
      </div>

      {hasGithub && (
        <a
          href={project.links.github}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-2"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
          </svg>
          Source
        </a>
      )}
    </article>
  )
}

function Projects() {
  const [active, setActive] = useState('all')

  const filtered =
    active === 'all' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="scroll-mt-20 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="font-mono text-sm text-accent">Selected work</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Projects
          </h2>
          <p className="mt-3 max-w-2xl text-ink-muted">
            Production systems shipped for real clients, AI integrations, a blockchain
            MVP, and personal engineering experiments. Hover a card for more detail.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                active === cat.id
                  ? 'bg-accent text-surface'
                  : 'border border-surface-3 text-ink-muted hover:border-accent/50 hover:text-ink'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              featured={active === 'all' ? project.category === 'flagship' : false}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
