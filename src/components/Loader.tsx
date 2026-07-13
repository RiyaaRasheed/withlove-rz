import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader({ onDone }: { onDone: () => void }) {
  const [glow, setGlow] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setGlow(true), 2400);
    const t2 = setTimeout(() => setGone(true), 3400);
    const t3 = setTimeout(onDone, 4000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      style={{ background: "#F8F1E7", pointerEvents: gone ? "none" : "auto" }}
      animate={{ opacity: gone ? 0 : 1 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <div className="relative flex flex-col items-center gap-4 w-full">
        <motion.div
          className="relative w-full flex justify-center"
          animate={
            glow
              ? { filter: "drop-shadow(0 0 34px rgba(201,163,90,0.95))" }
              : { filter: "drop-shadow(0 0 0px rgba(201,163,90,0))" }
          }
          transition={{ duration: 0.8 }}
        >
          <svg
            viewBox="0 0 600 240"
            preserveAspectRatio="xMidYMid meet"
            className="w-[min(92vw,560px)] h-auto"
            style={{ overflow: "visible" }}
          >
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f7e7b8" />
                <stop offset="35%" stopColor="#e6c674" />
                <stop offset="55%" stopColor="#c9a35a" />
                <stop offset="75%" stopColor="#a67c2a" />
                <stop offset="100%" stopColor="#f0d891" />
              </linearGradient>
              <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
                <feOffset dx="0" dy="4" result="off" />
                <feComponentTransfer><feFuncA type="linear" slope="0.45" /></feComponentTransfer>
                <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <motion.text
              x="300"
              y="160"
              textAnchor="middle"
              fontFamily="Great Vibes, cursive"
              fontSize="170"
              fill="none"
              stroke="url(#goldGrad)"
              strokeWidth="2.2"
              filter="url(#softShadow)"
              initial={{ pathLength: 0, fillOpacity: 0 }}
              animate={{
                pathLength: 1,
                fillOpacity: glow ? 1 : 0,
                fill: "url(#goldGrad)",
              }}
              transition={{
                pathLength: { duration: 2.2, ease: "easeInOut" },
                fillOpacity: { duration: 0.8, delay: 2.2 },
              }}
            >
              R &amp; Z
            </motion.text>
          </svg>
        </motion.div>
        <motion.p
          className="font-label text-xs"
          style={{ color: "#8C7A6B", letterSpacing: "0.4em" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: glow ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          BISMILLAH
        </motion.p>
      </div>
    </motion.div>
  );
}
