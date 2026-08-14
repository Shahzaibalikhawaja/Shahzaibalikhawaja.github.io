function Footer() {
  return (
    <footer className="border-t border-surface-3 px-5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-ink-dim sm:flex-row">
        <p>
          © {new Date().getFullYear()} Shahzaib Ali Khawaja
        </p>
        <p className="font-mono text-xs">
          Built with React · Vite · Tailwind
        </p>
      </div>
    </footer>
  )
}

export default Footer
