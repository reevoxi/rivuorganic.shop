import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "../data/siteData";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32 bg-organic-50 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-organic-200/40 blur-3xl -z-0" />

      <div className="relative mx-auto max-w-7xl section-padding">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Our Community"
          description="Real stories from families who made the switch to pure organic living."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass relative flex flex-col rounded-3xl p-8 shadow-soft"
            >
              <Quote className="h-8 w-8 text-organic-300" strokeWidth={1.5} />

              <div className="mt-4 flex gap-1">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-organic-500 text-organic-500"
                  />
                ))}
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-organic-900/75">
                "{t.quote}"
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-organic-200/60 pt-5">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-sm font-semibold text-organic-900">
                    {t.name}
                  </p>
                  <p className="text-xs text-organic-900/50">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
