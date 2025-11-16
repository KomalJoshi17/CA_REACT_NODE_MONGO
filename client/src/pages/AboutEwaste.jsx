import { FadeInSection } from "../components/ui/AnimatedSection.jsx";
import { motion } from "framer-motion";

export const AboutEwaste = () => {
  return (
    <div className="min-h-screen pb-16">
      <section className="section-py hero-gradient">
        <div className="container-xl space-y-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge-soft">Understanding e-waste</span>
            <h1 className="section-heading mt-6 max-w-3xl mx-auto">
              The global challenge of electronic waste in the circular economy
            </h1>
            <p className="section-subtitle mt-4 mx-auto">
              Electronic waste (\u201ce-waste\u201d) refers to discarded electrical and
              electronic devices and their components, including televisions, monitors,
              computers, mobile phones, and more. Proper collection, recycling and
              disposal are essential to protect public health and the environment.
            </p>
          </motion.div>
        </div>
      </section>

      <FadeInSection className="section-py">
        <div className="container-xl space-y-12">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="card-glass p-6 md:p-8 space-y-4">
              <h3 className="text-lg font-semibold text-slate-50">
                What is e-waste?
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                E-waste includes obsolete consumer and commercial electronics that
                contain valuable metals like gold, copper, and silver, as well as
                hazardous substances such as lead, mercury, and cadmium. Devices like
                smartphones, laptops, refrigerators, air conditioners, and lighting
                equipment all fall under this category.
              </p>
              <p className="text-sm leading-relaxed text-slate-400">
                With rapid technological advancement, the lifecycle of devices
                shortens annually, creating a mounting disposal challenge. In 2022, an
                estimated 59.4 million metric tons of e-waste was generated globally.
              </p>
            </div>

            <div className="card-glass p-6 md:p-8 space-y-4">
              <h3 className="text-lg font-semibold text-slate-50">
                Why does it matter?
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                Improper e-waste disposal leads to environmental contamination and
                significant health risks. When e-waste is incinerated or sent to
                landfills, toxic chemicals leach into soil and water, impacting
                ecosystems and human communities.
              </p>
              <p className="text-sm leading-relaxed text-slate-400">
                Recycling e-waste recovers precious metals and other materials,
                reducing the need for mining and conserving natural resources.
                Establishing robust, circular-economy-based e-waste management systems
                is critical to achieving global sustainability targets.
              </p>
            </div>
          </div>

          <div className="card-glass p-8 md:p-12 space-y-6">
            <h2 className="text-xl font-semibold text-slate-50">
              Key facts and figures
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <div className="text-3xl font-bold text-emerald-400">59.4M</div>
                <div className="mt-1 text-sm text-slate-300">
                  Metric tons generated (2022)
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-sky-400">17.4%</div>
                <div className="mt-1 text-sm text-slate-300">
                  Formally collected & recycled
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-400">$62B</div>
                <div className="mt-1 text-sm text-slate-300">
                  Raw materials value lost annually
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>
    </div>
  );
};
