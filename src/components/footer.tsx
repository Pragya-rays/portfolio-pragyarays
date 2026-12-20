
import Link from "next/link";
import { siteConfig } from "@/data/site";


const socialLinks = [
  { name: "GitHub", href: "https://github.com/Pragya-rays" },
  { name: "LinkedIn", href: "https://linkedin.com/in/pragyarai20s/" },
  { name: "X", href: "https://x.com/20sPragya" },
]

export function Footer() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <Link href="/" className="text-xl font-bold">
            
          </Link>
          <p className="mt-2 text-sm text-muted-foreground">
          Intent to build.
          </p>
        </div>

        <div className="flex flex-wrap gap-5">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.name}
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Built with 🤍 by{" "}
          <span className="font-medium text-foreground">Pragya</span>
        </p>

      </div>
    </footer>
  )
}
