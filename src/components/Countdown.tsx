import { useEffect, useState } from "react";

function diff(target: number) {
  const now = Date.now();
  const d = Math.max(0, target - now);
  const days = Math.floor(d / 86400000);
  const hours = Math.floor((d % 86400000) / 3600000);
  const mins = Math.floor((d % 3600000) / 60000);
  const secs = Math.floor((d % 60000) / 1000);
  return { days, hours, mins, secs };
}

export function Countdown({ iso }: { iso: string }) {
  const target = new Date(iso).getTime();
  const [t, setT] = useState(() => diff(target));

  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items = [
    { label: "DAYS", value: t.days },
    { label: "HOURS", value: t.hours },
    { label: "MINS", value: t.mins },
    { label: "SECS", value: t.secs },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full max-w-md mx-auto">
      {items.map((i) => (
        <div key={i.label} className="text-center">
          <div className="countdown-num">{String(i.value).padStart(2, "0")}</div>
          <div className="font-label text-[10px] sm:text-xs mt-2" style={{ color: "#8C7A6B" }}>
            {i.label}
          </div>
        </div>
      ))}
    </div>
  );
}
