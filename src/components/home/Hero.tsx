import { Button } from "@/components/Button";
import { TextLink } from "@/components/TextLink";

export function Hero() {
  return (
    <section className="pt-24 pb-28 lg:pt-36 lg:pb-44">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-1 lg:col-start-1 hidden lg:block">
            <p className="marginal [writing-mode:vertical-rl] rotate-180 mt-2">
              Est. by Mandy & Valentine
            </p>
          </div>

          <div className="lg:col-span-8 lg:col-start-2">
            <h1 className="font-display text-[var(--text-display-xl)] leading-[1.02] text-cream">
              Business ideas are easy. Building the system behind them is where
              most people get stuck.
            </h1>
          </div>

          <div className="mt-14 lg:col-span-4 lg:col-start-8 lg:mt-32 lg:row-start-1">
            <p className="text-lead">
              OverEmpire builds websites, software, admin panels, and workflows
              for operators who already have customers — and already feel where
              the gaps are.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/start-a-build">Start a build</Button>
              <TextLink href="/what-we-build" arrow={false}>
                See what we build
              </TextLink>
            </div>
          </div>
        </div>

        <hr className="rule-h mt-24 lg:mt-36" />

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <p className="lg:col-span-5 lg:col-start-2 font-display text-xl italic leading-snug text-cream-muted lg:text-2xl">
            We don&apos;t just build websites. We build the operating system
            behind the business.
          </p>
          <p className="lg:col-span-4 lg:col-start-8 text-body-muted">
            Booking that actually holds deposits. Admin your staff will open.
            Client records that survive staff turnover. That&apos;s the work.
          </p>
        </div>
      </div>
    </section>
  );
}
