import Link from "next/link";
import { Kicker } from "@/components/Kicker";
import { TextLink } from "@/components/TextLink";

const featured = {
  title: "Tattoo shop operating system",
  context: "Multi-artist studio · Netherlands",
  body: "Booking with deposits, per-artist calendars, client records, consent intake, and an admin view the front desk actually uses. Built because DMs and spreadsheets were costing them bookings every week.",
  href: "/case-studies#tattoo-shop-os",
};

const others = [
  {
    title: "Padel & community platform",
    note: "Court booking, memberships, venue admin — in build",
    href: "/case-studies#padel-community",
  },
  {
    title: "Local marketplace",
    note: "Vendor onboarding, listings, payments — architecture phase",
    href: "/case-studies#local-marketplace",
  },
  {
    title: "Service business dashboard",
    note: "Appointments, invoicing, team tasks in one place — live",
    href: "/case-studies#service-dashboard",
  },
];

export function FeaturedBuilds() {
  return (
    <section className="py-28 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Kicker>03 — Selected work</Kicker>
          </div>
          <TextLink href="/case-studies" className="lg:mb-1">
            All projects
          </TextLink>
        </div>

        <article className="mt-16 grid gap-10 border-t border-line pt-16 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <p className="text-kicker text-bronze-dim">{featured.context}</p>
            <h3 className="font-display mt-4 text-[var(--text-display-md)] leading-snug text-cream">
              {featured.title}
            </h3>
          </div>
          <div className="lg:col-span-5 lg:col-start-7 flex flex-col justify-between">
            <p className="text-lead">{featured.body}</p>
            <Link
              href={featured.href}
              className="mt-8 text-[0.8125rem] text-cream-muted hover:text-bronze"
            >
              Read the project →
            </Link>
          </div>
        </article>

        <hr className="rule-h mt-16" />

        <ul className="mt-0 divide-y divide-line">
          {others.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                className="group grid gap-2 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-x-8"
              >
                <span className="font-display text-xl text-cream group-hover:text-bronze lg:col-span-5 transition-colors">
                  {item.title}
                </span>
                <span className="text-body-muted lg:col-span-6">
                  {item.note}
                </span>
                <span
                  aria-hidden
                  className="hidden text-cream-faint group-hover:text-bronze lg:col-span-1 lg:block lg:text-right"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
