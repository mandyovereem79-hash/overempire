import { Kicker } from "@/components/Kicker";
import { TextLink } from "@/components/TextLink";

export function Founders() {
  return (
    <section className="py-28 lg:py-44">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-3">
            <Kicker>05</Kicker>
            <p className="mt-8 font-display text-2xl text-cream">Mandy</p>
            <p className="font-display text-2xl text-cream-muted">& Valentine</p>
          </div>

          <div className="mt-12 lg:col-span-7 lg:col-start-5 lg:mt-0">
            <p className="font-display text-[var(--text-display-md)] leading-[1.2] text-cream">
              We&apos;ve run businesses where the back office was held together
              with messages, memory, and late nights.
            </p>

            <div className="mt-12 space-y-6 text-body-muted max-w-2xl">
              <p>
                OverEmpire came from that — not from a pitch deck. We know what
                it costs when bookings slip, when deposits aren&apos;t enforced,
                when client history walks out with a former employee, when tax
                season hits and the numbers live in five places.
              </p>
              <p>
                We build for operators: tattoo studios, venues, service
                businesses, people with an idea who need the full structure, not
                another agency that disappears after launch.
              </p>
              <p>
                You work with us directly. No account managers, no junior team
                handed your project on week three.
              </p>
            </div>

            <div className="mt-14">
              <TextLink href="/contact">Talk to us</TextLink>
            </div>
          </div>

          <aside className="mt-16 lg:col-span-2 lg:col-start-11 lg:mt-8">
            <p className="marginal leading-relaxed">
              Bookings · Deposits · Client files · Staff schedules · Inventory ·
              Invoicing · The admin nobody designed
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
