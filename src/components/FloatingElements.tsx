import { useMemo } from "react";
import { motion } from "framer-motion";

function seed(n: number) {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 12,
    duration: 14 + Math.random() * 18,
    size: 0.6 + Math.random() * 1,
    drift: (Math.random() - 0.5) * 40,
  }));
}

export function FloatingElements() {
  const particles = useMemo(() => seed(25), []);
  const petals = useMemo(() => seed(20), []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={`d-${p.id}`}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: "-20px",
            width: `${3 * p.size}px`,
            height: `${3 * p.size}px`,
            background: "radial-gradient(circle, rgba(201,163,90,0.9), rgba(201,163,90,0))",
            filter: "blur(0.5px)",
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, p.drift, -p.drift, 0],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
      {petals.map((p) => (
        <motion.div
          key={`p-${p.id}`}
          className="absolute"
          style={{
            left: `${p.left}%`,
            top: "-30px",
            fontSize: `${14 * p.size}px`,
            color: "#c9a35a",
            opacity: 0.55,
          }}
          animate={{
            y: ["0vh", "115vh"],
            x: [0, p.drift * 2, -p.drift, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: p.duration + 8,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ❦
        </motion.div>
      ))}
    </div>
  );
}
