import { FadeInSection } from "../components/ui/AnimatedSection.jsx";

const steps = [
  {
    title: "Register & verify",
    description:
      "Households, businesses and recycling partners register with a unique identifier. Admins verify identities and approve professional partners.",
    badge: "Step 1"
  },
  {
    title: "Publish collection services",
    description:
      "Approved partners define service areas, accepted categories, slots and contact details. Listings are visible in city-wide search.",
    badge: "Step 2"
  },
  {
    title: "Schedule & hand over",
    description:
      "End-users schedule pickups or drop-offs, receive confirmations and hand over e-waste to certified partners for traceable treatment.",
    badge: "Step 3"
  }
];

export const HowItWorks = () => {
  return (
    <div className="min-h-screen section-py">
      <div className="container-xl space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="section-title">How the platform works</p>
          <h1 className="section-heading">
            A single, trusted channel for safe e-waste flows.
          </h1>
          <p className="section-subtitle">
            The platform is designed to mirror the lifecycle of e-waste management: from
            registration and verification to collection, transport and environmentally
            sound recycling.
          </p>
        </div>

        <FadeInSection className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="card-glass flex flex-col p-6">
              <span className="chip mb-4 bg-slate-900/70 text-xs font-semibold text-emerald-300">
                {step.badge}
              </span>
              <h3 className="mb-3 text-base font-semibold text-slate-50">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </FadeInSection>
      </div>
    </div>
  );
};
