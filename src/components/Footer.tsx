import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[90rem] px-6 py-20 lg:px-12 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <p className="font-display text-[var(--text-display-md)] leading-snug text-cream max-w-md">
              We build what runs behind the business — not just what faces the
              customer.
            </p>
            <p className="mt-8 max-w-sm text-body-muted">
              OverEmpire · Mandy & Valentine
              <br />
              Business infrastructure, niche software, full builds.
            </p>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-20 lg:justify-end">
            <ul className="space-y-2 text-[0.8125rem]">
              <li>
                <Link href="/" className="text-cream-muted hover:text-cream">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/what-we-build"
                  className="text-cream-muted hover:text-cream"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  className="text-cream-muted hover:text-cream"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/start-a-build"
                  className="text-cream-muted hover:text-cream"
                >
                  Start a build
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-cream-muted hover:text-cream"
                >
                  Contact
                </Link>
              </li>
            </ul>
            <div className="text-[0.8125rem] text-cream-faint">
              <a
                href="mailto:hello@overempire.com"
                className="text-cream-muted hover:text-bronze"
              >
                hello@overempire.com
              </a>
            </div>
          </div>
        </div>

        <hr className="rule-h mt-20" />
        <p className="mt-6 text-[0.75rem] text-cream-faint">
          © {new Date().getFullYear()} OverEmpire
        </p>
      </div>
    </footer>
  );
}
