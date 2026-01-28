import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{ marginBottom: "2rem" }}
    >
      <img
        src={logo}
        alt="Chai Culture Logo"
        className="brand-logo"
      />


      <h1>Brew the Royal Tradition</h1>

      <p style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
        A premium instant chai inspired by royal Indian households,
        blending heritage, warmth, and elegance in every cup.
      </p>
    </motion.div>
  );
}
