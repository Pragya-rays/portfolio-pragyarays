
"use client";

import { LiveClock } from "@/components/live-clock";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const navLinks = [
  { name: "About Me", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Books", href: "/books" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#151515]">
      <nav className="mx-auto flex h-12 max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* Logo */}
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-[#F5F2F0] transition-colors hover:text-[#93032E]"
        >
          PR.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#F5F2F0] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#93032E]"
                    : "text-[#A6A0A2] hover:text-[#F5F2F0]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          {/* Live Clock */}
          <div className="ml-4 border-l border-[#333] pl-5">
            <LiveClock />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              aria-label="Open navigation menu"
              className="rounded-md p-2 text-[#F5F2F0] transition-colors hover:text-[#93032E]"
            >
              <Menu className="h-4 w-4" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[85vw] max-w-sm border-[#292929] bg-[#151515] p-6 text-[#F5F2F0]"
            >
              <SheetHeader className="px-0">
                <SheetTitle className="text-lg font-semibold text-[#F5F2F0]">
                  Navigate
                </SheetTitle>
              </SheetHeader>

              <div className="mt-12 flex flex-col gap-8 px-2">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <SheetClose
                      key={link.name}
                      nativeButton={false}
                      render={
                        <Link
                          href={link.href}
                          className={`block w-full text-lg font-medium transition-colors ${
                            isActive
                              ? "text-[#93032E]"
                              : "text-[#A6A0A2] hover:text-[#F5F2F0]"
                          }`}
                        />
                      }
                    >
                      {link.name}
                    </SheetClose>
                  );
                })}
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </nav>
    </header>
  );
}
