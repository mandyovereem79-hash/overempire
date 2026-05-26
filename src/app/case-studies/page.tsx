import type { Metadata } from "next";
import Link from "next/link";
import { Kicker } from "@/components/Kicker";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Tattoo studio systems, padel venues, marketplaces, and service business operations — built by OverEmpire.",
};

const caseStudies = [
  {
    slug: "tattoo-shop-os",
    title: "Tattoo shop operating system",
    place: "Multi-artist studio",
    year: "2025",
    summary:
      "Booking in DMs, deposits ignored, artist calendars overlapping. We built booking with enforced deposits, per-artist scheduling, client files, and admin the front desk uses daily.",
    built:
      "Public booking · Artist calendars · Client CRM · Mollie deposits · Admin dashboard · Confirmations",
    status: "Live",
  },
  {
    slug: "padel-community",
    title: "Padel & community platform",
    place: "Sports venue",
    year: "2025",
    summary:
      "Courts booked by phone, memberships in a spreadsheet. Court booking with pricing rules, membership tiers, player profiles, venue admin.",
    built:
      "Court booking · Memberships · Player accounts · Venue admin",
    status: "In build",
  },
  {
    slug: "local-marketplace",
    title: "Local marketplace",
    place: "Two-sided platform",
    year: "2025",
    summary:
      "Founder had the model, not the structure. Vendor onboarding, listings, buyer messaging, payment flow with platform fee — architected and prototyped.",
    built:
      "Vendor onboarding · Listings · Messaging · Payment architecture",
    status: "Architecture",
  },
  {
    slug: "service-dashboard",
    title: "Service business dashboard",
    place: "Field service operator",
    year: "2024",
    summary:
      "Five apps, nothing synced, owner doing admin at night. One view: appointments, clients, invoices, team tasks.",
    built:
      "Unified schedule · Client view · Invoicing · Team tasks · Follow-ups",
    status: "Live",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <section className="pt-24 pb-16 lg:pt-36 lg:pb-24">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
          <Kicker>Projects</Kicker>
          <h1 className="font-display mt-6 max-w-3xl text-[var(--text-display-xl)] leading-[1.02] text-cream">
            Work we&apos;ve done and work in progress.
          </h1>
          <p className="mt-8 max-w-xl text-body-muted">
            Case write-ups are being finished. The structure below matches how
            we&apos;ll publish them.
          </p>
        </div>
      </section>

      <div className="border-t border-line">
        {caseStudies.map((study, index) => (
          <article
            key={study.slug}
            id={study.slug}
            className={`scroll-mt-20 border-b border-line ${
              index % 2 === 0 ? "bg-ink-elevated" : ""
            }`}
          >
            <div className="mx-auto max-w-[90rem] px-6 py-16 lg:px-12 lg:py-24">
              <div className="grid lg:grid-cols-12 lg:gap-x-8">
                <div className="lg:col-span-4">
                  <p className="text-kicker">
                    {study.place} · {study.year}
                  </p>
                  <h2 className="font-display mt-4 text-[var(--text-display-md)] leading-snug text-cream">
                    {study.title}
                  </h2>
                  <p className="mt-3 text-[0.8125rem] text-cream-faint">
                    {study.status}
                  </p>
                </div>
                <div className="mt-10 lg:col-span-6 lg:col-start-7 lg:mt-0">
                  <p className="text-lead">{study.summary}</p>
                  <p className="mt-8 text-kicker">Built</p>
                  <p className="mt-2 text-body-muted">{study.built}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
          <p className="font-display text-2xl text-cream">
            Similar problem?
          </p>
          <div className="mt-8 flex flex-wrap gap-8">
            <Button href="/start-a-build">Start a build</Button>
            <Link
              href="/contact"
              className="text-[0.9375rem] text-cream-muted hover:text-bronze border-b border-transparent hover:border-bronze pb-px"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
