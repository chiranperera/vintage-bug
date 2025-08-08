import { motion } from "framer-motion";
export default function Illustrations() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-wide">Illustrations</h1>
      <motion.div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6 }}
            className="aspect-square rounded-xl border border-neutral-200"/>
        ))}
      </motion.div>
    </section>
  );
}


