import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader({ onDone }: { onDone: () => void }) {
  const [glow, setGlow] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setGlow(true), 2600);
    const t2 = setTimeout(() => setGone(true), 3600);
    const t3 = setTimeout(onDone, 4200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "#F8F1E7" }}
      animate={{ opacity: gone ? 0 : 1 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      onAnimationComplete={() => {
        /* handled by timers */
      }}
    >
      <div className="relative flex flex-col items-center gap-4 px-6">
        <motion.div
          className="relative"
          animate={
            glow
              ? { filter: "drop-shadow(0 0 28px rgba(201,163,90,0.9))" }
              : { filter: "drop-shadow(0 0 0px rgba(201,163,90,0))" }
          }
          transition={{ duration: 0.8 }}
        >
          <svg
            viewBox="0 0 400 180"
            className="w-[min(85vw,460px)] h-auto"
            fill="none"
          >
            <motion.text
              x="200"
              y="120"
              textAnchor="middle"
              fontFamily="Great Vibes, cursive"
              fontSize="140"
              fill="none"
              stroke="#c9a35a"
              strokeWidth="1.2"
              initial={{ pathLength: 0, fillOpacity: 0 }}
              animate={{
                pathLength: 1,
                fillOpacity: glow ? 1 : 0,
                fill: "#c9a35a",
              }}
              transition={{
                pathLength: { duration: 2.4, ease: "easeInOut" },
                fillOpacity: { duration: 0.8, delay: 2.4 },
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
