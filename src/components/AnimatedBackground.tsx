export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0, background: "#F8F1E7" }}>
      {/* Soft radial gold glows */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(201,163,90,0.18), transparent 50%), radial-gradient(circle at 80% 70%, rgba(201,163,90,0.14), transparent 55%), radial-gradient(circle at 50% 90%, rgba(43,3,6,0.06), transparent 60%)",
        }}
      />
      {/* Islamic geometric pattern - very subtle */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.05]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="geo" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M40 0 L80 40 L40 80 L0 40 Z M40 10 L70 40 L40 70 L10 40 Z M40 20 L60 40 L40 60 L20 40 Z"
              fill="none"
              stroke="#2B0306"
              strokeWidth="0.6"
            />
            <circle cx="40" cy="40" r="4" fill="none" stroke="#2B0306" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo)" />
      </svg>
      {/* Ambient breathing light */}
      <div
        className="absolute inset-0 animate-pulse"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,163,90,0.08), transparent 70%)",
          animationDuration: "8s",
        }}
      />
    </div>
  );
}
