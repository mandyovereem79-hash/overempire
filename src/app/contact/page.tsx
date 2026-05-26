import type { Metadata } from "next";
import { Kicker } from "@/components/Kicker";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach Mandy and Valentine at OverEmpire.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-24 pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-5">
              <Kicker>Contact</Kicker>
              <h1 className="font-display mt-6 text-[var(--text-display-xl)] leading-[1.02] text-cream">
                Talk to us directly.
              </h1>
            </div>
            <div className="mt-10 lg:col-span-5 lg:col-start-7 lg:mt-16">
              <p className="text-lead">
                Questions about a project, a referral, or whether we take your
                kind of work — write to us.
              </p>
              <a
                href="mailto:hello@overempire.com"
                className="mt-8 inline-block font-display text-2xl text-cream hover:text-bronze transition-colors"
              >
                hello@overempire.com
              </a>
              <p className="mt-10 text-body-muted">
                For new builds, the{" "}
                <a href="/start-a-build" className="text-bronze hover:text-cream">
                  start a build
                </a>{" "}
                form gives us context before we speak.
              </p>
              <p className="mt-6 text-[0.8125rem] text-cream-faint">
                Response within two business days.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 lg:py-24">
        <div className="mx-auto max-w-xl px-6 lg:px-12">
          <form className="space-y-10">
            <div>
              <label htmlFor="contact-name" className="text-kicker block">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                className="mt-2 w-full border-b border-line bg-transparent py-3 text-cream focus:border-bronze focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="text-kicker block">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                className="mt-2 w-full border-b border-line bg-transparent py-3 text-cream focus:border-bronze focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="text-kicker block">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                required
                className="mt-2 w-full resize-none border border-line bg-ink-elevated p-4 text-cream focus:border-bronze focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="border border-cream/20 bg-cream/5 px-5 py-2.5 text-[0.9375rem] font-medium text-cream hover:border-bronze hover:text-bronze transition-colors"
            >
              Send
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
