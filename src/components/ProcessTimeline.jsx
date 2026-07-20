import { motion } from "framer-motion";
import { Sprout, Wheat, SearchCheck, PackageCheck, Truck } from "lucide-react";
import { processSteps } from "../data/siteData";
import SectionHeading from "./SectionHeading";

const icons = { Sprout, Wheat, SearchCheck, PackageCheck, Truck };

export default function ProcessTimeline() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl section-padding">
        <SectionHeading
          eyebrow="Our Process"
          title="From Farm to Your Table"
          description="A transparent journey that ensures every product reaches you at its natural best."
        />

        <div className="relative mt-16">
          {/* Connector line */}
          <div className="absolute left-6 top-0 h-full w-px bg-organic-200 lg:left-0 lg:top-6 lg:h-px lg:w-full" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-6">
            {processSteps.map((step, i) => {
              const Icon = icons[step.icon];
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0 pl-16 lg:pl-0"
                >
                  <span className="absolute left-0 top-0 lg:static lg:mb-6 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-organic-700 text-white shadow-soft ring-8 ring-beige z-10">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div className="lg:text-center">
                    <span className="font-display text-xs font-semibold uppercase tracking-widest text-organic-500">
                      Step {i + 1}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-organic-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-organic-900/60 lg:max-w-[200px] lg:mx-auto">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
