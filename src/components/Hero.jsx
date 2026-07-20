import { motion } from "framer-motion";
import { ArrowRight, Phone, Leaf, Sprout, Apple } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-36 pb-24 lg:pt-48 lg:pb-32"
    >
      {/* Soft gradient background */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-organic-100 via-beige to-beige" />
      <div className="absolute -top-40 -right-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-organic-300/30 blur-3xl" />
      <div className="absolute top-1/2 -left-40 -z-10 h-96 w-96 rounded-full bg-organic-100/60 blur-3xl" />

      {/* Floating decorative elements */}
      <motion.div
        aria-hidden
        className="hidden md:flex absolute top-32 left-[8%] h-16 w-16 items-center justify-center rounded-2xl bg-white/70 glass shadow-soft animate-float"
      >
        <Leaf className="h-7 w-7 text-organic-600" />
      </motion.div>
      <motion.div
        aria-hidden
        className="hidden md:flex absolute bottom-24 left-[16%] h-14 w-14 items-center justify-center rounded-full bg-white/70 glass shadow-soft animate-float-slow"
      >
        <Sprout className="h-6 w-6 text-organic-500" />
      </motion.div>
      <motion.div
        aria-hidden
        className="hidden md:flex absolute top-40 right-[10%] h-20 w-20 items-center justify-center rounded-3xl bg-white/70 glass shadow-soft animate-float-slow"
      >
        <Apple className="h-8 w-8 text-organic-600" />
      </motion.div>
      <motion.div
        aria-hidden
        className="hidden lg:block absolute bottom-16 right-[18%] h-3 w-3 rounded-full bg-organic-400 animate-float"
      />
      <motion.div
        aria-hidden
        className="hidden lg:block absolute top-56 right-[30%] h-2.5 w-2.5 rounded-full bg-organic-500 animate-float-slow"
      />

      <div className="relative mx-auto max-w-5xl section-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold uppercase tracking-widest text-organic-700 shadow-soft"
        >
          <Leaf className="h-3.5 w-3.5" />
          100% Certified Organic
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.08] tracking-tight text-organic-900"
        >
          Pure Organic
          <br />
          <span className="text-gradient">Living Starts Here</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-organic-900/70"
        >
          Fresh, Natural &amp; Chemical-Free Products Delivered with Care.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#products"
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-organic-700 px-8 py-4 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:bg-organic-800 hover:-translate-y-0.5"
          >
            Explore Products
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-semibold text-organic-800 shadow-soft transition-all duration-300 hover:-translate-y-0.5"
          >
            <Phone className="h-4 w-4" />
            Contact Us
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs font-medium text-organic-900/50"
        >
          <span>No Pesticides</span>
          <span className="h-1 w-1 rounded-full bg-organic-400" />
          <span>No Preservatives</span>
          <span className="h-1 w-1 rounded-full bg-organic-400" />
          <span>Lab Tested Purity</span>
          <span className="h-1 w-1 rounded-full bg-organic-400" />
          <span>Farm to Doorstep</span>
        </motion.div>
      </div>
    </section>
  );
}
