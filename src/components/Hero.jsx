import { profile } from '../data/profile'
import { scrollToSection } from '../lib/scroll'

function scrollTo(id, e) {
  e.preventDefault()
  const ok = scrollToSection(id, -80)
  if (!ok) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-24 pb-16"
    >
      {/* soft gradient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-accent-2/20 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <div className="animate-fade-up">
          <p className="mb-4 font-mono text-sm text-accent">
            Hi there, I&apos;m
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
            Shahzaib Ali Khawaja
          </h1>
          <p className="mt-3 font-mono text-lg text-accent-2 sm:text-xl">
            {profile.titles.join('  ·  ')}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              onClick={(e) => scrollTo('projects', e)}
              className="rounded-lg bg-accent px-5 py-3 font-semibold text-surface transition-colors hover:bg-accent-2"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollTo('contact', e)}
              className="rounded-lg border border-surface-3 px-5 py-3 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Get in Touch
            </a>
          </div>

          <div className="mt-8 flex gap-4">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-surface-3 text-ink-muted transition-colors hover:border-accent hover:text-accent"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
              </svg>
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-surface-3 text-ink-muted transition-colors hover:border-accent hover:text-accent"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-surface-3 text-ink-muted transition-colors hover:border-accent hover:text-accent"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 5L2 7" />
              </svg>
            </a>
          </div>
        </div>

        <div className="relative mx-auto animate-float">
          <div className="absolute inset-0 -z-10 scale-105 rounded-full bg-gradient-to-tr from-accent to-accent-2 blur-2xl opacity-40" />
          <img
            src="profile.jpg"
            alt="Shahzaib Ali Khawaja"
            className="aspect-[3/4] w-64 rounded-2xl border border-surface-3 object-cover shadow-2xl sm:w-80"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
