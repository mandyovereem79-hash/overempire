import { Kicker } from "@/components/Kicker";

export function Problem() {
  return (
    <section className="border-t border-line py-28 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <Kicker>01</Kicker>
            <h2 className="font-display mt-6 text-[var(--text-display-lg)] leading-[1.08] text-cream">
              Most businesses don&apos;t need another website. They need
              structure.
            </h2>
          </div>

          <div className="mt-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
            <p className="text-lead">
              The front looks fine. Behind it: bookings in DMs, payments chased
              manually, client history in someone&apos;s head, admin done at
              midnight.
            </p>
            <p className="mt-8 text-body-muted">
              That gap — between what customers see and what actually runs the
              week — is where small businesses lose hours and money. A new
              landing page doesn&apos;t close it.
            </p>
          </div>
        </div>

        <div className="mt-20 lg:mt-28 lg:ml-[33.333%]">
          <ul className="space-y-0 max-w-2xl">
            {[
              "Bookings split across WhatsApp, email, and a calendar nobody trusts",
              "Clients asking questions you already answered — no shared record",
              "A website with nowhere for money or appointments to go",
              "Owner doing admin that should have been designed out on day one",
              "Five tools that don't share data",
              "An idea with branding done and operations not started",
            ].map((line) => (
              <li
                key={line}
                className="border-t border-line py-5 text-[0.9375rem] leading-relaxed text-cream-muted"
              >
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
