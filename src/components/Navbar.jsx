import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf, ShoppingBag } from "lucide-react";
import { navLinks } from "../data/siteData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl section-padding flex items-center justify-between rounded-full transition-all duration-500 ${
          scrolled
            ? "glass shadow-soft mx-4 lg:mx-auto px-5 py-2.5"
            : "bg-transparent px-2 py-2"
        }`}
      >
        <a href="#home" className="flex items-center gap-2 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-organic-700 text-white shadow-soft transition-transform duration-300 group-hover:rotate-12">
            <Leaf className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-organic-900">
            Rivu <span className="text-organic-600">Organic</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-sm font-medium text-organic-900/80 transition-colors hover:text-organic-700 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-organic-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-full bg-organic-700 px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-organic-800 hover:shadow-glow hover:-translate-y-0.5"
          >
            <ShoppingBag className="h-4 w-4" />
            Shop Now
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full text-organic-900 hover:bg-organic-100 transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden mx-4 mt-3 rounded-3xl glass shadow-soft overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-organic-900 hover:bg-organic-100 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#products"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-organic-700 px-6 py-3 text-sm font-semibold text-white shadow-soft"
              >
                <ShoppingBag className="h-4 w-4" />
                Shop Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
