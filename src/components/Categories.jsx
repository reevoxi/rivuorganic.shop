import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "../data/siteData";
import SectionHeading from "./SectionHeading";

export default function Categories() {
  return (
    <section id="categories" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl section-padding">
        <SectionHeading
          eyebrow="Explore"
          title="Shop by Category"
          description="From orchard to pantry, discover a curated range of organic essentials sourced with integrity."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.a
              href="#featured-products"
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative h-80 overflow-hidden rounded-3xl shadow-soft"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-organic-900/85 via-organic-900/10 to-transparent transition-opacity duration-500 group-hover:from-organic-900/95" />

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold">{cat.name}</h3>
                    <p className="mt-2 max-w-[85%] text-sm text-white/75 opacity-0 -translate-y-1 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                      {cat.description}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-all duration-300 group-hover:bg-organic-500 group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
