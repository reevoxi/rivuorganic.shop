import { motion } from "framer-motion";
import {
  Leaf,
  Tractor,
  FlaskConical,
  Truck,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { features } from "../data/siteData";
import SectionHeading from "./SectionHeading";

const icons = { Leaf, Tractor, FlaskConical, Truck, ShieldCheck, Wallet };

export default function WhyChooseUs() {
  return (
    <section id="why-organic" className="relative py-24 lg:py-32 bg-organic-50">
      <div className="mx-auto max-w-7xl section-padding">
        <SectionHeading
          eyebrow="Why Organic"
          title="Why Choose Rivu Organic"
          description="A promise of purity, backed by transparent sourcing and uncompromising quality at every step."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = icons[feature.icon];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group relative rounded-3xl bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-glow"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-organic-100 text-organic-700 transition-all duration-300 group-hover:bg-organic-700 group-hover:text-white group-hover:rotate-6">
                  <Icon className="h-7 w-7" strokeWidth={1.8} />
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-organic-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-organic-900/60">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
