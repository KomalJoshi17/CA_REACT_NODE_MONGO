import { FadeInSection } from "../components/ui/AnimatedSection.jsx";

const highlights = [
  {
    title: "Compliant & hassle-free",
    body: "End-to-end workflows aligned with national e-waste rules, documentation-ready handovers and auditable data trails.",
    icon: "✓"
  },
  {
    title: "Best market discovery",
    body: "Real-time bids from verified recyclers and asset buyers so you get fair, transparent pricing for IT assets.",
    icon: "₹"
  },
  {
    title: "Largest partner network",
    body: "Onboarded collection partners and recyclers across cities with verified licenses and treatment capacities.",
    icon: "∞"
  }
];

const steps = [
  "Share your e-waste inventory and locations.",
  "We match you with compliant collection partners.",
  "Receive optimised quotes and pickup schedules.",
  "Secure pickup, digital documentation and tracking.",
  "Access dashboards for impact, compliance and audit."
];

export const WhyChooseUs = () => {
  return (
    <div className="min-h-screen section-py">
      <div className="container-xl space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="section-title">Why choose our e-waste platform</p>
          <h1 className="section-heading">
            A digital, compliant and data-driven way to dispose e-waste.
          </h1>
          <p className="section-subtitle">
            Inspired by leading enterprise platforms, we combine compliance, commercial
            efficiency and a strong recycler network in a single system.
          </p>
        </div>

        <FadeInSection className="grid gap-6 md:grid-cols-3">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="card-glass flex flex-col gap-3 p-6 shadow-lg shadow-emerald-500/5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-sm font-semibold text-emerald-300">
                {h.icon}
              </div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
                {h.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">{h.body}</p>
            </div>
          ))}
        </FadeInSection>

        <FadeInSection className="grid gap-10 md:grid-cols-[1.2fr,1fr]">
          <div className="space-y-5">
            <h2 className="section-heading text-2xl md:text-3xl">
              Typical challenges we solve.
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex gap-3">
                <span className="mt-1 h-5 w-5 flex-none rounded-full bg-red-500/20 text-center text-[11px] font-semibold text-red-300">
                  !
                </span>
                <span>Fragmented brokers and informal channels with limited traceability.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-5 w-5 flex-none rounded-full bg-red-500/20 text-center text-[11px] font-semibold text-red-300">
                  !
                </span>
                <span>Manual documentation, spreadsheets and email trails for every pickup.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-5 w-5 flex-none rounded-full bg-red-500/20 text-center text-[11px] font-semibold text-red-300">
                  !
                </span>
                <span>Limited visibility into recycler licenses, capacities and material flows.</span>
              </li>
            </ul>
          </div>

          <div className="card-glass p-6 md:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
              Get started in 5 simple steps
            </h3>
            <ol className="mt-4 space-y-3 text-sm text-slate-300">
              {steps.map((s, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-emerald-500/15 text-[11px] font-semibold text-emerald-300">
                    {idx + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </FadeInSection>
      </div>
    </div>
  );
};
