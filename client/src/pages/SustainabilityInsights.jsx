import { FadeInSection } from "../components/ui/AnimatedSection.jsx";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid } from "recharts";

const regionData = [
  { region: "Europe", rate: 42 },
  { region: "Americas", rate: 24 },
  { region: "Asia", rate: 17 },
  { region: "Oceania", rate: 6 },
  { region: "Africa", rate: 1 }
];

export const SustainabilityInsights = () => {
  return (
    <div className="min-h-screen section-py">
      <div className="container-xl space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="section-title">Sustainability insights</p>
          <h1 className="section-heading">
            Visualising formal collection rates across regions.
          </h1>
          <p className="section-subtitle">
            Data-driven dashboards allow cities, recyclers and regulators to monitor
            performance and identify opportunities for policy interventions.
          </p>
        </div>

        <FadeInSection className="grid gap-8 md:grid-cols-[1.4fr,1fr]">
          <div className="card-glass p-6 md:p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
                Formal collection rate by region
              </h2>
              <span className="chip">Share of e-waste collected (%)</span>
            </div>
            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionData} margin={{ left: -10, right: 8, top: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#111827" />
                  <XAxis
                    dataKey="region"
                    stroke="#9ca3af"
                    tickLine={false}
                    tickMargin={8}
                    fontSize={11}
                  />
                  <Tooltip
                    cursor={{ fill: "#020617" }}
                    contentStyle={{
                      backgroundColor: "#020617",
                      borderRadius: 12,
                      border: "1px solid rgba(148,163,184,0.5)",
                      fontSize: 12
                    }}
                  />
                  <Bar
                    dataKey="rate"
                    radius={6}
                    fill="url(#regionGradient)"
                    maxBarSize={46}
                  />
                  <defs>
                    <linearGradient id="regionGradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#22c55e" />
                      <stop offset="100%" stopColor="#0ea5e9" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-4">
            <div className="card-glass p-6 space-y-3 text-sm text-slate-300">
              <h3 className="text-base font-semibold text-slate-50">
                Closing the reporting gap
              </h3>
              <p>
                Many regions still lack comprehensive, formal reporting systems for
                e-waste flows. Digital platforms help capture collection events,
                transfer notes and treatment outcomes in a structured way.
              </p>
              <p>
                Over time, this enables transparent, comparable indicators aligned with
                international monitoring frameworks.
              </p>
            </div>
          </div>
        </FadeInSection>
      </div>
    </div>
  );
};
