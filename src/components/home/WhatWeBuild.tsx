import Link from "next/link";
import { Kicker } from "@/components/Kicker";

const lines = [
  {
    num: "I",
    title: "Niche SaaS",
    body: "Software for one industry, built around how that business actually runs — not a generic app with your logo.",
    detail:
      "Tattoo studios, booking-heavy venues, inventory-heavy trades. Artist scheduling, deposits, client files, staff views.",
    href: "/what-we-build#niche-saas",
  },
  {
    num: "II",
    title: "Business infrastructure",
    body: "The layer between your brand and your week: sites that connect to booking, portals clients use, admin your team opens daily.",
    detail:
      "Payments, booking flows, dashboards, automations, SOPs written for real handoffs — not slide decks.",
    href: "/what-we-build#infrastructure",
  },
  {
    num: "III",
    title: "Idea to launch",
    body: "You have the concept. You need the whole machine: brand, site, backend, workflow, and a launch that includes operations.",
    detail:
      "One build team from first conversation to first real customer — not a chain of freelancers.",
    href: "/what-we-build#idea-to-launch",
  },
];

export function WhatWeBuild() {
  return (
    <section className="border-t border-line bg-ink-elevated py-28 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker>02 — What we build</Kicker>
            <p className="mt-8 font-display text-[var(--text-display-md)] leading-snug text-cream">
              Three kinds of work. Most projects touch more than one.
            </p>
          </div>
        </div>

        <div className="mt-20 lg:mt-24 space-y-0">
          {lines.map((line, i) => (
            <article
              key={line.num}
              className={`grid gap-8 border-t border-line py-14 lg:grid-cols-12 lg:gap-x-8 lg:py-20 ${
                i === 0 ? "" : ""
              }`}
            >
              <div className="lg:col-span-1">
                <span className="font-display text-2xl text-bronze-dim">
                  {line.num}
                </span>
              </div>
              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl leading-snug text-cream lg:text-3xl">
                  {line.title}
                </h3>
              </div>
              <div className="lg:col-span-5 lg:col-start-6">
                <p className="text-lead">{line.body}</p>
                <p className="mt-5 text-body-muted">{line.detail}</p>
                <Link
                  href={line.href}
                  className="mt-8 inline-block text-[0.8125rem] text-bronze hover:text-cream"
                >
                  More on {line.title.toLowerCase()} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
