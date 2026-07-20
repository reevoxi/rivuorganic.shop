import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import { navLinks } from "../data/siteData";

const socials = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    path: "M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a1 1 0 110 2 1 1 0 010-2zm-5 2a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    path: "M13.5 22v-8.5H16l.5-3.5h-3V7.7c0-1 .3-1.7 1.7-1.7H16.6V2.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.4v2.9H7v3.5h2.9V22h3.6z",
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    path: "M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 00-7 3.8A11.7 11.7 0 013 4.8a4.2 4.2 0 001.3 5.6c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.7 3.3 4a4.2 4.2 0 01-1.9.1 4.2 4.2 0 003.9 2.9A8.3 8.3 0 012 18.6a11.7 11.7 0 006.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.3z",
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-organic-900 pt-20 pb-8 overflow-hidden">
      <div className="absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-organic-700/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1.2fr] gap-12">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-organic-500 text-white">
                <Leaf className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="font-display text-lg font-semibold text-white">
                Rivu <span className="text-organic-400">Organic</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Premium organic groceries and natural products, sourced with
              integrity and delivered with care — from our farms to your
              family's table.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/70 transition-all duration-300 hover:bg-organic-500 hover:text-white hover:-translate-y-0.5"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Quick Links
            </h4>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-organic-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Contact
            </h4>
            <ul className="mt-5 flex flex-col gap-4">
              <li className="flex items-start gap-3 text-sm text-white/55">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-organic-400" />
                <a href="mailto:hello@rivuorganic.shop" className="hover:text-organic-400 transition-colors">
                  hello@rivuorganic.shop
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/55">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-organic-400" />
                <a href="tel:+911234567890" className="hover:text-organic-400 transition-colors">
                  +91 12345 67890
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/55">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-organic-400" />
                <span>Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Rivu Organic. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            rivuorganic.shop · Pure Organic Living
          </p>
        </div>
      </div>
    </footer>
  );
}
