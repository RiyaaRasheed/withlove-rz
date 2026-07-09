import { motion } from "framer-motion";
import { CONTENT } from "../lib/content";

export function EventCard() {
  const e = CONTENT.event;
  return (
    <motion.a
      href={e.mapsUrl}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -4, boxShadow: "0 20px 40px -20px rgba(43,3,6,0.35)" }}
      transition={{ duration: 0.3 }}
      className="luxe-card block mx-auto"
      style={{ width: "min(90vw, 420px)", maxWidth: 420 }}
    >
      <span className="corner-bl" />
      <span className="corner-br" />
      <div className="luxe-inset" />
      <div className="shimmer" />
      <div className="relative z-10 text-center">
        <p className="font-arabic text-2xl mb-1" style={{ color: "#C9A35A" }}>
          {e.cultural}
        </p>
        <p
          className="font-label text-[11px]"
          style={{ color: "#8C7A6B", letterSpacing: "0.3em" }}
        >
          {e.label.toUpperCase()}
        </p>
        <div
          className="my-4 h-px mx-auto"
          style={{ background: "linear-gradient(to right, transparent, #C9A35A, transparent)", width: "80%" }}
        />
        <p className="font-display text-3xl sm:text-4xl" style={{ color: "#2B0306" }}>
          {e.date.split(",")[0]}
        </p>
        <p className="font-body text-lg mt-1" style={{ color: "#2B1A14" }}>
          {e.date.split(",").slice(1).join(",").trim()}
        </p>
        <p className="font-label text-xs mt-1" style={{ color: "#8C7A6B" }}>
          {e.secondaryDate}
        </p>
        <p className="font-display text-2xl mt-4" style={{ color: "#C9A35A" }}>
          {e.time}
        </p>
        <div
          className="my-4 h-px mx-auto"
          style={{ background: "linear-gradient(to right, transparent, #C9A35A, transparent)", width: "50%" }}
        />
        <p className="font-body text-lg font-semibold" style={{ color: "#2B1A14" }}>
          {e.venueName}
        </p>
        <p className="font-body text-base" style={{ color: "#8C7A6B" }}>
          {e.venueAddress}
        </p>
        <p
          className="font-label text-[10px] mt-4"
          style={{ color: "#C9A35A", letterSpacing: "0.3em" }}
        >
          TAP TO OPEN MAP →
        </p>
      </div>
    </motion.a>
  );
}
