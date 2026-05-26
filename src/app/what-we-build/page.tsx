import type { Metadata } from "next";
import Link from "next/link";
import { Kicker } from "@/components/Kicker";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "What we build",
  description:
    "Niche SaaS, business infrastructure, and full idea-to-launch builds for operators who need systems that work.",
};

const sections = [
  {
    id: "niche-saas",
    label: "I",
    title: "Niche SaaS",
    lead: "One industry. One way of working. Software shaped around that — not the other way around.",
    body: [
      "We build for businesses where off-the-shelf tools force daily workarounds: tattoo studios with per-artist rules, venues with peak pricing, trades with inventory tied to jobs.",
      "Booking with real availability logic. Deposits that stick. Client records that outlast staff changes. Internal views your team opens without training videos.",
    ],
    fit: "You know exactly how your business should run. No product on the market matches it.",
  },
  {
    id: "infrastructure",
    label: "II",
    title: "Business infrastructure",
    lead: "What connects your brand to Tuesday afternoon: the site, the portal, the admin, the money.",
    body: [
      "A website that isn't a dead end — it hands off to booking, payment, or a client login. Portals where customers see status without emailing you. Admin built for the tasks you repeat every day.",
      "Automations where they save real time. SOPs your team can follow when you're not in the room.",
    ],
    fit: "You have revenue and clients. The backend is spreadsheets, stress, and tools that don't talk.",
  },
  {
    id: "idea-to-launch",
    label: "III",
    title: "Idea to launch",
    lead: "You need the whole thing built — not a logo and a waitlist.",
    body: [
      "Brand, site, backend, workflow, launch steps that include operations — not just a go-live date. One team from first conversation through first paying customer.",
      "You leave knowing what you own and how to run it.",
    ],
    fit: "You have the idea and the judgment. You need builders who think in systems.",
  },
];

export default function WhatWeBuildPage() {
  return (
    <>
      <section className="pt-24 pb-20 lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-8">
              <Kicker>Work</Kicker>
              <h1 className="font-display mt-6 text-[var(--text-display-xl)] leading-[1.02] text-cream">
                What we build
              </h1>
            </div>
            <p className="mt-10 text-lead lg:col-span-4 lg:col-start-9 lg:mt-24">
              We start with how the business runs. The deliverable follows — site,
              software, dashboard, or all three.
            </p>
          </div>
        </div>
      </section>

      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className={`scroll-mt-20 border-t border-line py-20 lg:py-28 ${
            index % 2 === 1 ? "bg-ink-elevated" : ""
          }`}
        >
          <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
            <div className="grid lg:grid-cols-12 lg:gap-x-8">
              <div className="lg:col-span-1">
                <span className="font-display text-2xl text-bronze-dim">
                  {section.label}
                </span>
              </div>
              <div className="mt-6 lg:col-span-4 lg:mt-0">
                <h2 className="font-display text-[var(--text-display-md)] leading-snug text-cream">
                  {section.title}
                </h2>
                <p className="mt-4 text-lead">{section.lead}</p>
              </div>
              <div className="mt-10 lg:col-span-5 lg:col-start-7 lg:mt-0 space-y-5">
                {section.body.map((p) => (
                  <p key={p.slice(0, 40)} className="text-body-muted">
                    {p}
                  </p>
                ))}
                <p className="pt-6 border-t border-line text-[0.9375rem] text-cream">
                  <span className="text-cream-faint">Good fit if </span>
                  {section.fit}
                </p>
                <Link
                  href="/start-a-build"
                  className="inline-block text-[0.8125rem] text-bronze hover:text-cream"
                >
                  Discuss this →
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-line py-20 lg:py-28">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
          <p className="font-display text-2xl text-cream max-w-md">
            Not sure which applies? Most builds blend two or three.
          </p>
          <div className="mt-8">
            <Button href="/start-a-build">Start a build</Button>
          </div>
        </div>
      </section>
    </>
  );
}
