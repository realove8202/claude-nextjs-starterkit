import Link from "next/link"
import { PackageIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"

const navItems = [
  { label: "기능", href: "#features" },
  { label: "컴포넌트", href: "#components" },
  { label: "시작하기", href: "#get-started" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <PackageIcon className="size-5" />
          <span>Starter Kit</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              size="sm"
              render={<Link href={item.href} />}
            >
              {item.label}
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            render={
              <a
                href="https://ui.shadcn.com"
                target="_blank"
                rel="noreferrer"
              />
            }
          >
            문서
          </Button>
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
