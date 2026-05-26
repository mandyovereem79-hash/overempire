import { Button } from "@/components/Button";

export function Cta() {
  return (
    <section className="border-t border-line py-28 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[var(--text-display-lg)] leading-[1.08] text-cream">
              Have an idea, a messy operation, or something that should exist but
              doesn&apos;t yet?
            </h2>
            <p className="mt-8 max-w-lg text-body-muted">
              Tell us where you are. We&apos;ll say honestly if we can help and
              what the first build would look like.
            </p>
            <div className="mt-10">
              <Button href="/start-a-build">
                Book a build strategy session
              </Button>
            </div>
          </div>
          <div className="mt-12 lg:col-span-4 lg:col-start-9 lg:mt-4">
            <p className="text-kicker">Usually starts with</p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-cream-muted">
              One call. You explain the business and what&apos;s broken. We map
              what needs to exist — and whether we&apos;re the right people to
              build it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
