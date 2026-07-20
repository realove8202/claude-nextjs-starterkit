import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} Next.js 15 Starter Kit. All rights
          reserved.
        </p>
        <nav className="flex items-center gap-4">
          <Link
            href="https://nextjs.org"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Next.js
          </Link>
          <Link
            href="https://ui.shadcn.com"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            shadcn/ui
          </Link>
          <Link
            href="https://tailwindcss.com"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Tailwind CSS
          </Link>
        </nav>
      </div>
    </footer>
  )
}
