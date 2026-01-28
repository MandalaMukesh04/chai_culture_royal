import { motion } from "framer-motion";

export default function Story() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      style={{ marginBottom: "2rem" }}
    >
      <h2>Our Story</h2>

      <p style={{ fontSize: "0.9rem", lineHeight: "1.7" }}>
        In royal Indian homes, chai was not just a beverage — it was a ritual.
        Chai Culture revives this timeless tradition using premium ingredients
        and refined flavors, crafted for the modern lifestyle.
      </p>
    </motion.div>
  );
}
