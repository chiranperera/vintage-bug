import { motion } from "framer-motion";

const sparkle = {
  hidden: { opacity: 0, scale: 0.8, rotate: -15 },
  show: (i) => ({
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { delay: 0.2 + i * 0.12, type: "spring", stiffness: 220, damping: 18 },
  }),
};

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 md:pt-16">
      <div className="text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          className="font-serif text-3xl md:text-4xl italic tracking-wide"
        >
          Illustrated Tales from
        </motion.p>

        <div className="relative inline-block">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            className="font-serif text-[34px] leading-tight md:text-6xl lg:text-7xl tracking-[0.06em] uppercase mt-2"
          >
            THE VINTAGE BUG
          </motion.h1>

          {/* sparkles */}
          <motion.span
            className="absolute -left-10 top-3 hidden md:block"
            custom={0}
            variants={sparkle}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            ✦
          </motion.span>
          <motion.span
            className="absolute -right-10 top-3 hidden md:block"
            custom={1}
            variants={sparkle}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            ✦
          </motion.span>
        </div>
      </div>

      {/* badges */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3"
      >
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6, rotate: i === 2 ? 2 : -2 }}
            className="aspect-square rounded-full border border-neutral-200 bg-white shadow-[0_8px_20px_-12px_rgba(0,0,0,0.12)] grid place-items-center"
          >
            <img
              src={`/badges/badge-${i}.svg`}
              alt={`Badge ${i}`}
              className="w-[70%] h-[70%] object-contain"
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}


