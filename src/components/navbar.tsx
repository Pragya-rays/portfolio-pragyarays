
import Link from "next/link"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { Menu } from "lucide-react"

const navLinks = [
  { name: "About Me", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Blog", href: "/blog" },
]

export function Navbar() {
  return (
    <header className="w-full border-b">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight">
          PR.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              className="rounded-md p-2 hover:bg-accent"
              aria-label="Open navigation menu"
            >
              <Menu className="h-6 w-6" />
            </SheetTrigger>

            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Navigation</SheetTitle>
              </SheetHeader>

              <div className="mt-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <SheetClose
                    key={link.name}
                    nativeButton={false}
                    render={
                      <Link
                        href={link.href}
                        className="text-base font-medium text-muted-foreground hover:text-foreground"
                      />
                    }
                  >
                    {link.name}
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </nav>
    </header>
  )
}
