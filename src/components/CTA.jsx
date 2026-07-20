import { motion } from "framer-motion";
import { ArrowRight, Leaf } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-28">
      <div className="mx-auto max-w-7xl section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-organic-700 via-organic-600 to-organic-800 px-8 py-16 sm:px-16 sm:py-20 text-center shadow-glow"
        >
          <div className="absolute -top-16 -left-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-organic-300/20 blur-3xl" />
          <Leaf className="absolute top-8 right-10 h-16 w-16 text-white/10 hidden sm:block animate-float-slow" />
          <Leaf className="absolute bottom-10 left-12 h-10 w-10 text-white/10 hidden sm:block animate-float" />

          <div className="relative">
            <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white">
              Join Rivu Organic
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
              Start Your Organic Journey Today
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/75">
              Fresh, chemical-free products delivered straight to your door —
              taste the difference nature makes.
            </p>

            <div className="mt-9">
              <a
                href="#products"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-organic-800 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Shop Now
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
