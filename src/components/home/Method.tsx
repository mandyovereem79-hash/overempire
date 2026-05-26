import { Kicker } from "@/components/Kicker";

const steps = [
  {
    title: "Clarify the business model",
    text: "Who pays, when, for what. What a good week looks like. We write this down before touching design or code.",
  },
  {
    title: "Map the workflow",
    text: "Inquiry to paid job to follow-up. Every handoff, every place data gets retyped, every thing that breaks on busy days.",
  },
  {
    title: "Build what clients see",
    text: "Site, booking flow, portal — only what the workflow actually needs.",
  },
  {
    title: "Build what your team uses",
    text: "Admin, records, permissions. This is usually where the real value is.",
  },
  {
    title: "Wire money, time, and people",
    text: "Payments, calendars, notifications, CRM — connected so nobody is the integration layer.",
  },
  {
    title: "Launch, then fix what breaks",
    text: "Real launch with real users. First month is for the things you couldn't see on paper.",
  },
];

export function Method() {
  return (
    <section className="border-t border-line bg-ink-elevated py-28 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <Kicker>04 — How we work</Kicker>
            <h2 className="font-display mt-6 text-[var(--text-display-lg)] leading-[1.08] text-cream">
              From idea to operating system.
            </h2>
            <p className="mt-6 text-body-muted max-w-xs">
              No workshops for the sake of workshops. We stay close to the
              business until the system matches how it runs.
            </p>
          </div>

          <ol className="mt-16 lg:col-span-6 lg:col-start-7 lg:mt-0 space-y-0">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="grid gap-3 border-t border-line py-9 lg:grid-cols-[2rem_1fr] lg:gap-x-6"
              >
                <span className="text-kicker text-cream-faint tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-body-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
