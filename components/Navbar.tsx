import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
      <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="h-2 w-2 rounded-full bg-sage animate-blink" />
          <span className="font-display font-bold text-lg tracking-tight text-paper">
            MEDIAHOST
          </span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-mono">
          <Link href="/#playground" className="text-paper/60 hover:text-paper transition-colors">
            playground
          </Link>
          <Link href="/docs" className="text-paper/60 hover:text-paper transition-colors">
            docs
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-paper/60 hover:text-paper transition-colors"
          >
            github ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
