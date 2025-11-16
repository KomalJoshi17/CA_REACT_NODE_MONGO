import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HeroSection } from "../components/ui/HeroSection.jsx";
import { TestimonialsSlider } from "../components/ui/TestimonialsSlider.jsx";
import { ServiceCard } from "../components/ui/ServiceCard.jsx";
import { FadeInSection } from "../components/ui/AnimatedSection.jsx";
import { api } from "../api/axios.js";
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  YAxis,
  CartesianGrid
} from "recharts";

const ewasteTrend = [
  { year: "2010", volume: 33 },
  { year: "2014", volume: 41 },
  { year: "2018", volume: 53.6 },
  { year: "2022", volume: 59.4 },
  { year: "2025", volume: 64.7 }
];

const categoryBreakdown = [
  { label: "Large equipment", share: "40%" },
  { label: "Small IT & telecom", share: "15%" },
  { label: "Screens & monitors", share: "14%" },
  { label: "Cooling & freezing", share: "17%" },
  { label: "Lighting & others", share: "14%" }
];

export const Home = () => {
  const [filters, setFilters] = useState({ location: "", type: "", date: "" });
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const params = {};
        if (filters.location) params.location = filters.location;
        if (filters.type) params.type = filters.type;
        if (filters.date) params.date = filters.date;
        const { data } = await api.get("/services", { params });
        setServices(data);
      } catch (err) {
        console.error("Failed to fetch services", err);
      }
    };
    fetchServices();
  }, [filters]);

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Global stats / counters */}
      <FadeInSection className="section-py bg-slate-950">
        <div className="container-xl space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3 max-w-xl">
              <p className="section-title">Global e-waste snapshot</p>
              <h2 className="section-heading">
                A rapidly growing stream with low formal collection rates.
              </h2>
              <p className="section-subtitle">
                Use this platform to connect households, businesses and certified
                recyclers, and to increase formal collection and traceable recycling.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4 md:w-[420px]">
              <div className="card-glass flex flex-col justify-between px-4 py-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-300">
                  Generated (2022)
                </span>
                <span className="mt-2 text-2xl font-semibold text-emerald-400 md:text-3xl">
                  59.4M t
                </span>
              </div>
              <div className="card-glass flex flex-col justify-between px-4 py-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-sky-300">
                  Recycled formally
                </span>
                <span className="mt-2 text-2xl font-semibold text-sky-400 md:text-3xl">
                  17.4%
                </span>
              </div>
              <div className="card-glass flex flex-col justify-between px-4 py-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-amber-300">
                  Lost materials
                </span>
                <span className="mt-2 text-2xl font-semibold text-amber-300 md:text-3xl">
                  $62B
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-[1.5fr,1fr]">
            <div className="card-glass p-6 md:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  Global e-waste trend
                </h3>
                <span className="chip">Million metric tons per year</span>
              </div>
              <div className="mt-4 h-64 md:h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={ewasteTrend} margin={{ left: -18, right: 4, top: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                    <XAxis
                      dataKey="year"
                      stroke="#9ca3af"
                      tickLine={false}
                      tickMargin={6}
                      fontSize={11}
                    />
                    <YAxis
                      stroke="#9ca3af"
                      tickLine={false}
                      tickMargin={6}
                      fontSize={11}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#020617",
                        borderRadius: 12,
                        border: "1px solid rgba(148,163,184,0.5)",
                        fontSize: 12
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="volume"
                      stroke="#22c55e"
                      strokeWidth={2.4}
                      dot={{ r: 3.2, strokeWidth: 0 }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card-glass p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
                  Category insights
                </p>
                <p className="text-sm text-slate-300">
                  E-waste flows are dominated by large equipment and cooling/freezing
                  appliances. Understanding category composition helps cities prioritise
                  infrastructure.
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-300/90">
                  {categoryBreakdown.map((c) => (
                    <li key={c.label} className="flex items-center justify-between">
                      <span>{c.label}</span>
                      <span className="chip ml-2 bg-slate-900/70 text-xs font-semibold text-emerald-300">
                        {c.share}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-glass p-6 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  Platform impact
                </p>
                <p className="text-xs text-slate-400">
                  Every verified collection partner and registered household contributes to
                  higher formal collection rates and transparent flows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* Service discovery section */}
      <FadeInSection className="section-py bg-slate-950/95">
        <div className="container-xl space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3 max-w-xl">
              <p className="section-title">Find a collection or recycling partner</p>
              <h2 className="section-heading">
                Search verified services by city, category and availability.
              </h2>
              <p className="section-subtitle">
                Filter in real time and connect with certified partners that support
                safe, traceable e-waste logistics.
              </p>
            </div>
            <div className="card-glass w-full max-w-md p-4 md:p-5">
              <div className="grid gap-3 md:grid-cols-3">
                <div className="md:col-span-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Location
                  </label>
                  <input
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none ring-emerald-500/40 focus:border-emerald-400 focus:ring"
                    placeholder="City / Region"
                    value={filters.location}
                    onChange={(e) => setFilters((f) => ({ ...f, location: e.target.value }))}
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Category
                  </label>
                  <input
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none ring-emerald-500/40 focus:border-emerald-400 focus:ring"
                    placeholder="Laptops, batteries..."
                    value={filters.type}
                    onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Date
                  </label>
                  <input
                    type="date"
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none ring-emerald-500/40 focus:border-emerald-400 focus:ring"
                    value={filters.date}
                    onChange={(e) => setFilters((f) => ({ ...f, date: e.target.value }))}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s._id} service={s} />
            ))}
            {services.length === 0 && (
              <div className="card-glass col-span-full flex items-center justify-between px-6 py-5 text-sm text-slate-300">
                <span>
                  No services match your filters yet. Try adjusting filters or check back as
                  new partners join.
                </span>
              </div>
            )}
          </div>
        </div>
      </FadeInSection>

      <TestimonialsSlider />
    </div>
  );
};
