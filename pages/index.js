import Hero from "@/components/Hero";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <Hero />
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl px-4 py-24 prose prose-neutral"
      >
        <h2>Welcome</h2>
        <p>
          This is a placeholder copy area. Replace with brand storytelling or featured
          content. Imagery will be added later.
        </p>
      </motion.section>
    </>
  );
}
