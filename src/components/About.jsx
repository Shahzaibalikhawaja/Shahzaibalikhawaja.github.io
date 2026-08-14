import { profile, education } from '../data/profile'

function About() {
  return (
    <section id="about" className="scroll-mt-20 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="font-mono text-sm text-accent">A bit about me</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            About
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-5 text-lg leading-relaxed text-ink-muted">
            <p>
              I&apos;m {profile.firstName} — a full-stack and backend engineer who
              started out just enjoying coding and now builds the backbone of web
              applications every day. I love crafting solid, reliable systems that
              make web apps tick, whether that&apos;s designing APIs, modelling
              databases, wiring up AI features, or making sure everything runs
              smoothly behind the scenes.
            </p>
            <p>
              Over the past couple of years at Markcoders I&apos;ve shipped
              production software for a wide range of clients: a hot-sauce discovery
              app with tens of thousands of users, an AI mental-health chatbot with
              clinical retrieval, a blockchain car-registration MVP, HR SaaS,
              job-portal platforms, and ERP-style pricing engines. Every project
              taught me something about building systems that real people rely on.
            </p>
            <p>
              Outside client work I keep a steady stream of personal experiments —
              turning a keyboard volume knob into a virtual steering wheel, or
              building a statistically-driven sleep tracker across 101 documented
              test-driven steps. I like understanding how things work under the
              hood, and I bring that curiosity to every codebase I touch.
            </p>
          </div>

          <div className="rounded-2xl border border-surface-3 bg-surface-2/60 p-6 h-fit">
            <h3 className="mb-4 font-semibold text-ink">Education</h3>
            {education.map((edu) => (
              <div key={edu.degree}>
                <p className="font-medium text-ink">{edu.degree}</p>
                <p className="mt-1 text-sm text-accent-2">
                  {edu.school} · {edu.period}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{edu.note}</p>
              </div>
            ))}
            <div className="mt-6 border-t border-surface-3 pt-4">
              <p className="text-sm text-ink-dim">Location</p>
              <p className="mt-1 font-medium text-ink">{profile.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
