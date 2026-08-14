import { scrollToSection } from '../lib/scroll'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function handleNav(e, href) {
  e.preventDefault()
  const target = href.replace('#', '')
  const ok = scrollToSection(target, -80)
  if (!ok) {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
  }
}

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-surface-3/70 bg-surface/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a
          href="#home"
          onClick={(e) => handleNav(e, '#home')}
          className="font-mono text-lg font-bold tracking-tight text-accent"
        >
          SK<span className="text-accent-2">.dev</span>
        </a>
        <ul className="flex items-center gap-1.5 sm:gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="rounded-md px-2 py-1.5 text-sm text-ink-muted transition-colors hover:text-ink sm:px-3"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={(e) => handleNav(e, '#contact')}
              className="ml-1 rounded-lg bg-accent px-3.5 py-1.5 text-sm font-semibold text-surface transition-colors hover:bg-accent-2"
            >
              Hire Me
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
