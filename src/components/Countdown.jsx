import { useEffect, useState } from "react";

export default function Countdown() {
  const [days, setDays] = useState(0);

  useEffect(() => {
    const launchDate = new Date("2026-03-01").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = launchDate - now;

      setDays(Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24))));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ marginBottom: "1.5rem", color: "#d4af37" }}>
      <strong>Launching in {days} days</strong>
    </div>
  );
}
