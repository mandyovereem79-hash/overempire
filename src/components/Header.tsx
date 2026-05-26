"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/what-we-build", label: "Work" },
  { href: "/case-studies", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-line bg-ink/95">
      <div className="mx-auto flex h-14 max-w-[90rem] items-baseline justify-between px-6 lg:h-16 lg:px-12">
        <Link
          href="/"
          className="font-display text-[1.35rem] text-cream"
          onClick={() => setOpen(false)}
        >
          OverEmpire
        </Link>

        <nav className="hidden items-baseline gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[0.8125rem] ${
                pathname === link.href
                  ? "text-cream"
                  : "text-cream-muted hover:text-cream"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/start-a-build"
            className={`text-[0.8125rem] ${
              pathname === "/start-a-build"
                ? "text-bronze"
                : "text-cream-muted hover:text-bronze"
            }`}
          >
            Start a build
          </Link>
        </nav>

        <button
          type="button"
          className="text-[0.8125rem] text-cream-muted md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line px-6 py-10 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-display text-2xl text-cream"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/start-a-build"
              className="font-display text-2xl text-bronze"
              onClick={() => setOpen(false)}
            >
              Start a build
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
