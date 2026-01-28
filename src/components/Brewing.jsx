import { motion } from "framer-motion";

export default function Brewing() {
  return (
    <div style={{ margin: "2rem 0", textAlign: "center" }}>
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          width: "60px",
          height: "40px",
          border: "2px solid #d4af37",
          borderRadius: "0 0 12px 12px",
          margin: "auto",
          position: "relative"
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-14px",
            top: "6px",
            width: "10px",
            height: "22px",
            border: "2px solid #d4af37",
            borderRadius: "10px"
          }}
        />
      </motion.div>

      <p style={{ marginTop: "0.6rem", fontSize: "0.85rem" }}>
        Brewing something royal…
      </p>
    </div>
  );
}
