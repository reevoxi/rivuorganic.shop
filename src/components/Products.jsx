import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Check } from "lucide-react";
import { products } from "../data/siteData";
import SectionHeading from "./SectionHeading";

export default function Products() {
  return (
    <section id="products" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl section-padding">
        <SectionHeading
          eyebrow="Best Sellers"
          title="Featured Products"
          description="Handpicked organic favourites, loved by thousands of households across India."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }) {
  const [added, setAdded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-glow"
    >
      <div className="relative h-56 overflow-hidden bg-organic-50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-organic-700 shadow-soft">
          Organic
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-base font-semibold text-organic-900">
          {product.name}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-organic-900/60">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <p className="font-display text-lg font-semibold text-organic-800">
            {product.price}
            <span className="ml-1 text-xs font-normal text-organic-900/50">
              {product.unit}
            </span>
          </p>
        </div>

        <button
          onClick={() => setAdded(true)}
          disabled={added}
          className={`mt-4 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
            added
              ? "bg-organic-100 text-organic-700"
              : "bg-organic-700 text-white hover:bg-organic-800"
          }`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" /> Added
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
