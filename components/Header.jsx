import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/illustrations", label: "Illustrations" },
  { href: "/thoughts", label: "Thoughts" },
  { href: "/paintings", label: "Paintings" },
  { href: "/about", label: "About Me" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 ${
        scrolled ? "shadow-[0_8px_20px_-12px_rgba(0,0,0,0.15)]" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between py-4">
          {/* Left nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm tracking-wide uppercase">
            {navItems.slice(0, 3).map((item) => (
              <Link key={item.href} href={item.href} className="hover:opacity-70 transition">
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Logo center */}
          <Link href="/" className="flex items-center">
            <motion.div
              className="h-12 w-12 rounded-full border border-neutral-300 grid place-items-center text-xs font-semibold"
              whileHover={{ rotate: 8 }}
              whileTap={{ scale: 0.95 }}
            >
              VB
            </motion.div>
          </Link>

          {/* Right nav + CTA */}
          <div className="hidden md:flex items-center gap-6 text-sm tracking-wide">
            {navItems.slice(3).map((item) => (
              <Link key={item.href} href={item.href} className="hover:opacity-70 transition uppercase">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="ml-2">
              <motion.span
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-block rounded-full bg-neutral-900 px-5 py-2 text-white text-sm shadow-sm hover:shadow-md"
              >
                Contact Me
              </motion.span>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-300"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
          >
            <span className="sr-only">Menu</span>
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-5 bg-neutral-800 transition ${open ? "translate-y-2 rotate-45" : ""}`}></span>
              <span className={`block h-0.5 w-5 bg-neutral-800 transition ${open ? "opacity-0" : ""}`}></span>
              <span className={`block h-0.5 w-5 bg-neutral-800 transition ${open ? "-translate-y-2 -rotate-45" : ""}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-neutral-200"
          >
            <ul className="flex flex-col py-3 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block px-3 py-2 hover:bg-neutral-50"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="px-3 pt-2">
                <Link href="/contact" onClick={() => setOpen(false)}>
                  <span className="inline-block w-full text-center rounded-full bg-neutral-900 px-5 py-2 text-white text-sm">Contact Me</span>
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </div>
    </header>
  );
}


