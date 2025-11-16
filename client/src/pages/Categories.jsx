import { FadeInSection } from "../components/ui/AnimatedSection.jsx";

const categories = [
  {
    name: "Screens & monitors",
    description: "TVs, computer monitors, laptops and other display equipment.",
    color: "from-sky-400/60 to-emerald-300/60"
  },
  {
    name: "Small IT & telecom",
    description: "Mobile phones, routers, tablets, wearables and accessories.",
    color: "from-emerald-400/70 to-lime-300/70"
  },
  {
    name: "Large equipment",
    description: "Washing machines, dryers, dishwashers and industrial gear.",
    color: "from-orange-400/70 to-amber-300/70"
  },
  {
    name: "Cooling & freezing",
    description: "Refrigerators, freezers, air conditioners and heat pumps.",
    color: "from-cyan-400/70 to-sky-300/70"
  },
  {
    name: "Lighting equipment",
    description: "Fluorescent lamps, LED lamps and luminaires.",
    color: "from-violet-400/70 to-fuchsia-300/70"
  },
  {
    name: "Other small equipment",
    description: "Toys, tools, medical devices and monitoring instruments.",
    color: "from-rose-400/70 to-orange-300/70"
  }
];

export const Categories = () => {
  return (
    <div className="min-h-screen section-py">
      <div className="container-xl space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="section-title">E-waste categories</p>
          <h1 className="section-heading">Understanding what goes where.</h1>
          <p className="section-subtitle">
            The platform categorises equipment using internationally aligned groups.
            This enables better reporting, harmonised statistics and appropriate
            treatment routes.
          </p>
        </div>

        <FadeInSection className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="card-glass relative flex min-h-[180px] flex-col justify-between overflow-hidden p-6"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${cat.color} opacity-20`}
              />
              <div className="relative">
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
                  {cat.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </FadeInSection>
      </div>
    </div>
  );
};
