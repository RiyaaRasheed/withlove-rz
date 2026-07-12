import { useMemo } from "react";
import { motion } from "framer-motion";

function seedDust(n: number) {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 12,
    duration: 14 + Math.random() * 18,
    size: 0.6 + Math.random() * 1,
    drift: (Math.random() - 0.5) * 40,
    opacity: 0.4 + Math.random() * 0.5,
  }));
}

function seedPetals(n: number) {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 14,
    duration: 10 + Math.random() * 6, // 10–16s
    size: 18 + Math.random() * 10,     // 18–28px
    drift: (Math.random() - 0.5) * 140, // px drift L/R
    rotate: (Math.random() - 0.5) * 120,
    opacity: 0.7 + Math.random() * 0.25, // 0.7–0.95
    hue: 340 + Math.random() * 20,
  }));
}

/**
 * Elegant hand-drawn rose petal (single-color, gradient-friendly).
 * viewBox 24x24, teardrop with subtle vein.
 */
function Petal({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden>
      <defs>
        <radialGradient id="pg" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffd4dc" />
          <stop offset="60%" stopColor={color} />
          <stop offset="100%" stopColor="#8a1c2b" />
        </radialGradient>
      </defs>
      <path
        d="M12 1 C 18 6, 21 12, 17 20 C 14 23, 10 23, 7 20 C 3 12, 6 6, 12 1 Z"
        fill="url(#pg)"
        stroke="rgba(90,10,20,0.35)"
        strokeWidth="0.4"
      />
      <path d="M12 4 C 12 10, 12 16, 12 21" stroke="rgba(90,10,20,0.25)" strokeWidth="0.4" fill="none" />
    </svg>
  );
}

export function FloatingElements() {
  const particles = useMemo(() => seedDust(25), []);
  const petals = useMemo(() => seedPetals(35), []);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 1 }}
    >
      {particles.map((p) => (
        <motion.div
          key={`d-${p.id}`}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: "-20px",
            width: `${3 * p.size}px`,
            height: `${3 * p.size}px`,
            background: "radial-gradient(circle, rgba(201,163,90,0.95), rgba(201,163,90,0))",
            filter: "blur(0.5px)",
            willChange: "transform, opacity",
          }}
          animate={{
            y: ["-2vh", "108vh"],
            x: [0, p.drift, -p.drift, 0],
            opacity: [0, p.opacity, p.opacity, 0],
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
            top: "-40px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            filter: "drop-shadow(0 3px 6px rgba(80,10,20,0.25))",
            willChange: "transform, opacity",
          }}
          animate={{
            y: ["-4vh", "110vh"],
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4, 0],
            rotate: [0, p.rotate, p.rotate * 2, p.rotate * 2.6],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.15, 0.85, 1],
          }}
        >
          <Petal color={`hsl(${p.hue}, 65%, 55%)`} />
        </motion.div>
      ))}
    </div>
  );
}
