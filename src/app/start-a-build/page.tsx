import type { Metadata } from "next";
import { Kicker } from "@/components/Kicker";

export const metadata: Metadata = {
  title: "Start a build",
  description:
    "Book a build strategy session with Mandy and Valentine. Tell us about your business and what needs to exist.",
};

export default function StartABuildPage() {
  return (
    <>
      <section className="pt-24 pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-7">
              <Kicker>Start</Kicker>
              <h1 className="font-display mt-6 text-[var(--text-display-xl)] leading-[1.02] text-cream">
                Build strategy session
              </h1>
              <p className="mt-8 text-lead max-w-xl">
                One conversation. You explain the business and what&apos;s not
                working. We tell you what we&apos;d build first — and whether
                we&apos;re the right fit.
              </p>
            </div>
            <aside className="mt-12 lg:col-span-4 lg:col-start-9 lg:mt-16">
              <p className="text-kicker">After that</p>
              <ol className="mt-4 space-y-4 text-body-muted text-[0.9375rem]">
                <li>
                  <span className="text-cream">Scope</span> — workflow map,
                  phases, what ships first
                </li>
                <li>
                  <span className="text-cream">Build</span> — admin and money
                  paths before polish
                </li>
                <li>
                  <span className="text-cream">Launch</span> — real users, real
                  fixes in month one
                </li>
              </ol>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 lg:py-24">
        <div className="mx-auto max-w-xl px-6 lg:px-12">
          <form className="space-y-10" action="/contact" method="get">
            <div>
              <label htmlFor="name" className="text-kicker block">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="mt-2 w-full border-b border-line bg-transparent py-3 text-cream placeholder:text-cream-faint focus:border-bronze focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-kicker block">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2 w-full border-b border-line bg-transparent py-3 text-cream focus:border-bronze focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="business" className="text-kicker block">
                Business
              </label>
              <input
                id="business"
                name="business"
                type="text"
                placeholder="What you do, where you are"
                className="mt-2 w-full border-b border-line bg-transparent py-3 text-cream placeholder:text-cream-faint focus:border-bronze focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="stage" className="text-kicker block">
                Where you are
              </label>
              <select
                id="stage"
                name="stage"
                className="mt-2 w-full border-b border-line bg-ink py-3 text-cream focus:border-bronze focus:outline-none"
                defaultValue=""
              >
                <option value="" disabled>
                  Select
                </option>
                <option value="idea">Idea — need everything</option>
                <option value="early">Early — need structure</option>
                <option value="growing">Growing — systems breaking</option>
                <option value="existing">Have something — needs rebuild</option>
              </select>
            </div>

            <div>
              <label htmlFor="needs" className="text-kicker block">
                What needs to exist
              </label>
              <textarea
                id="needs"
                name="needs"
                rows={6}
                required
                placeholder="What's broken, what you've tried, what a good outcome looks like"
                className="mt-2 w-full resize-none border border-line bg-ink-elevated p-4 text-cream placeholder:text-cream-faint focus:border-bronze focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="budget" className="text-kicker block">
                Budget (optional)
              </label>
              <select
                id="budget"
                name="budget"
                className="mt-2 w-full border-b border-line bg-ink py-3 text-cream focus:border-bronze focus:outline-none"
              >
                <option value="">Prefer not to say</option>
                <option value="5-15k">€5k – €15k</option>
                <option value="15-30k">€15k – €30k</option>
                <option value="30-50k">€30k – €50k</option>
                <option value="50k+">€50k+</option>
              </select>
            </div>

            <button
              type="submit"
              className="border border-cream/20 bg-cream/5 px-5 py-2.5 text-[0.9375rem] font-medium text-cream hover:border-bronze hover:text-bronze transition-colors"
            >
              Send request
            </button>

            <p className="text-[0.75rem] text-cream-faint">
              We reply within two business days. No mailing list.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
