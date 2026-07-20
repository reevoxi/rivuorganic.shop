import { motion } from "framer-motion";
import { Target, HeartHandshake, Sprout, Leaf } from "lucide-react";

const values = [
  {
    icon: Sprout,
    title: "Our Mission",
    description:
      "To make truly organic living accessible by connecting families directly with farms that respect the earth.",
  },
  {
    icon: HeartHandshake,
    title: "Our Values",
    description:
      "Transparency, sustainability, and fairness — for our farmers, our customers, and the planet we share.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl section-padding grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-glow h-[420px] sm:h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80"
              alt="Organic farm at sunrise where Rivu Organic sources its produce"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-organic-900/40 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute -bottom-8 -right-4 sm:right-6 glass rounded-3xl shadow-soft p-6 w-56"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-organic-700 text-white">
                <Leaf className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-organic-900">12+ Years</p>
                <p className="text-xs text-organic-900/60">of organic trust</p>
              </div>
            </div>
          </motion.div>

          <div className="hidden lg:block absolute -top-8 -left-8 h-28 w-28 rounded-full bg-organic-200/50 blur-2xl -z-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="order-1 lg:order-2"
        >
          <span className="inline-flex items-center rounded-full bg-organic-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-organic-700">
            About Rivu Organic
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-organic-900">
            Rooted in Nature,
            <br /> Grown with Care
          </h2>
          <p className="mt-6 text-base leading-relaxed text-organic-900/65">
            Rivu Organic began with a simple belief — that everyday food should
            be honest, wholesome, and free from harmful chemicals. We work
            hand-in-hand with certified organic farmers across India to bring
            you produce and pantry staples the way nature intended, from soil
            to your table.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-organic-100 bg-white p-6 transition-all duration-300 hover:border-organic-300 hover:shadow-soft"
              >
                <value.icon className="h-6 w-6 text-organic-600" strokeWidth={1.8} />
                <h3 className="mt-4 font-display text-base font-semibold text-organic-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-organic-900/60">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
