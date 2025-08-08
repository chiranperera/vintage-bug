import Link from "next/link";
import { motion } from "framer-motion";

const nav = [
  { href: "/", label: "Home" },
  { href: "/illustrations", label: "Illustrations" },
  { href: "/thoughts", label: "Thoughts" },
  { href: "/paintings", label: "Paintings" },
  { href: "/about", label: "About me" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-neutral-200">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 md:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4 text-sm text-neutral-600">
          <div className="h-12 w-12 rounded-full border border-neutral-300 grid place-items-center text-xs font-semibold">VB</div>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wide">QUICK LINKS</h3>
          <ul className="space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:opacity-70 transition">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-sm space-y-2">
          <h3 className="mb-3 text-sm font-semibold tracking-wide">CONTACT INFO</h3>
          <p>
            <span className="font-medium">Phone No.:</span> 330–456–2245
          </p>
          <p>
            <span className="font-medium">Email Address:</span> info@thevintagebug.com
          </p>
          <p>
            <span className="font-medium">Address:</span> 5523 East St Berlin, OH 44610
          </p>
          <p>
            <span className="font-medium">Mailing address:</span> P.O. Box 307 Berlin, OH 44610
          </p>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wide">STAY IN TOUCH</h3>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-3"
          >
            <motion.input
              whileFocus={{ scale: 1.01 }}
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-full border border-neutral-300 px-4 py-2 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-300"
            />
            <div className="flex gap-3">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full bg-neutral-900 px-4 py-2 text-sm text-white"
              >
                SIGN UP
              </motion.button>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full border border-neutral-300 px-4 py-2 text-sm"
              >
                SIGN IN
              </motion.button>
            </div>
          </form>
        </div>
      </div>
      <div className="py-6 text-center text-xs text-neutral-500 border-t border-neutral-200">
        © 2025 All Rights Reserved | The Vintage Bug
      </div>
    </footer>
  );
}


