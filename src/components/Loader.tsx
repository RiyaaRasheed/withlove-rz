import { motion } from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";

type EnterEvent =
  | ReactPointerEvent<HTMLButtonElement>
  | ReactMouseEvent<HTMLButtonElement>
  | ReactTouchEvent<HTMLButtonElement>
  | ReactKeyboardEvent<HTMLButtonElement>;

type EnterResult = void | Promise<void>;

export function Loader({
  onEnter,
  onDismissed,
}: {
  onEnter: (e: EnterEvent) => EnterResult;
  onDismissed?: () => void;
}) {
  const [glow, setGlow] = useState(false);
  const [gone, setGone] = useState(false);
  const pendingRef = useRef(false);
  const exitingRef = useRef(false);

  useEffect(() => {
    const t = setTimeout(() => setGlow(true), 2400);
    return () => clearTimeout(t);
  }, []);

  const beginExit = () => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setGone(true);
  };

  const handleEnterGesture = (e: EnterEvent) => {
    if (exitingRef.current || pendingRef.current) return;

    // Fire FIRST, synchronously inside the gesture, before event cleanup or animation.
    const result = onEnter(e);

    e.stopPropagation();

    if (result && typeof result.then === "function") {
      pendingRef.current = true;
      result.then(beginExit).catch(() => {
        pendingRef.current = false;
        // Keep the button mounted so click/touch/next tap can retry playback.
      });
      return;
    }

    beginExit();
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center px-4"
      style={{
        background: "#F8F1E7",
        zIndex: 2147483000,
        pointerEvents: "auto",
        userSelect: "none",
        WebkitUserSelect: "none",
        touchAction: "manipulation",
      }}
      initial={{ opacity: 1 }}
      animate={{ opacity: gone ? 0 : 1 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      onAnimationComplete={() => {
        if (gone) onDismissed?.();
      }}
      onPointerDownCapture={(e) => {
        // Block all pointer events on anything behind the loader
        const target = e.target as HTMLElement;
        if (!target.closest("[data-enter-button]")) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      <div className="relative flex flex-col items-center gap-6 w-full">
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

        {glow && !gone && (
          <motion.button
            key="enter-btn"
            type="button"
            data-enter-button
            onPointerDown={handleEnterGesture}
            onTouchStart={handleEnterGesture}
            onClick={handleEnterGesture}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleEnterGesture(e);
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="mt-2 font-label"
            style={{
              letterSpacing: "0.35em",
              fontSize: "12px",
              color: "#2B0306",
              padding: "14px 34px",
              background:
                "linear-gradient(135deg, #f7e7b8 0%, #e6c674 35%, #c9a35a 60%, #a67c2a 100%)",
              border: "1px solid rgba(201,163,90,0.6)",
              borderRadius: "999px",
              boxShadow:
                "0 6px 20px rgba(201,163,90,0.35), inset 0 1px 0 rgba(255,255,255,0.5)",
              cursor: "pointer",
              WebkitTapHighlightColor: "transparent",
              touchAction: "manipulation",
              pointerEvents: "auto",
            }}
          >
            ENTER INVITATION
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
