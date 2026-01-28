import { motion } from "framer-motion";

export default function Promise() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      style={{
        margin: "2rem 0",
        padding: "1rem",
        border: "1px solid #d4af37",
        borderRadius: "8px"
      }}
    >
      <h2>Our Royal Promise</h2>

      <p>👑 Rooted in Indian heritage</p>
      <p>☕ Crafted with premium ingredients</p>
      <p>✨ Balanced for modern lifestyles</p>
    </motion.div>
  );
}
