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
  // Distribute petals across horizontal bands to avoid clustering.
  return Array.from({ length: n }, (_, i) => {
    const band = (i / n) * 100 + (Math.random() * (100 / n));
    const depth = Math.random(); // 0 = far/soft, 1 = near/sharper
    return {
      id: i,
      left: Math.min(98, Math.max(2, band)),
      delay: Math.random() * 20,
      duration: 26 + Math.random() * 18, // 26–44s slow float
      size: 12 + Math.random() * 6,       // 12–18px
      drift: (Math.random() - 0.5) * 60,  // gentle L/R drift
      rotate: (Math.random() - 0.5) * 40, // subtle rotation
      opacity: 0.25 + Math.random() * 0.2, // 0.25–0.45
      blur: depth < 0.55 ? 1.2 + Math.random() * 1.4 : 0.2 + Math.random() * 0.3,
      scale: 0.85 + depth * 0.3,
    };
  });
}

/**
 * Soft blush rose petal — desaturated, delicate, luxury feel.
 */
function Petal() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden>
      <defs>
        <radialGradient id="petal-soft" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fbe6ea" stopOpacity="1" />
          <stop offset="55%" stopColor="#efc4cc" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#c99aa4" stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <path
        d="M12 1.5 C 17.5 6.5, 20 12, 16.5 19.5 C 13.8 22.5, 10.2 22.5, 7.5 19.5 C 4 12, 6.5 6.5, 12 1.5 Z"
        fill="url(#petal-soft)"
      />
    </svg>
  );
}

export function FloatingElements() {
  const particles = useMemo(() => seedDust(25), []);
  const petals = useMemo(() => seedPetals(22), []);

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
            filter: `blur(${p.blur}px)`,
            transform: `scale(${p.scale})`,
            willChange: "transform, opacity",
          }}
          animate={{
            y: ["-6vh", "112vh"],
            x: [0, p.drift, -p.drift * 0.5, p.drift * 0.3, 0],
            rotate: [0, p.rotate, p.rotate * 1.6, p.rotate * 2],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.2, 0.8, 1],
          }}
        >
          <Petal />
        </motion.div>
      ))}
    </div>
  );
}
