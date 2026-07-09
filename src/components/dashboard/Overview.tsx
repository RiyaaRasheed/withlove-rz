import { motion } from "framer-motion";
import type { Invitee } from "../../lib/supabase";

function StatCard({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <div className="luxe-card">
      <span className="corner-bl" />
      <span className="corner-br" />
      <div className="luxe-inset" />
      <div className="relative z-10">
        <p className="font-label text-[10px]" style={{ color: "#8C7A6B", letterSpacing: "0.3em" }}>
          {label}
        </p>
        <p className="font-display text-5xl mt-2" style={{ color }}>{value}</p>
      </div>
    </div>
  );
}

export function Overview({ invitees }: { invitees: Invitee[] }) {
  const total = invitees.length;
  const attending = invitees.filter((i) => i.rsvp === "attending").length;
  const declined = invitees.filter((i) => i.rsvp === "declined").length;
  const pending = invitees.filter((i) => i.rsvp === "pending").length;
  const guests = invitees.reduce((s, i) => s + (i.rsvp === "attending" ? i.guest_count : 0), 0);

  const pct = (n: number) => (total ? (n / total) * 100 : 0);
  const recent = [...invitees]
    .filter((i) => i.responded_at)
    .sort((a, b) => (b.responded_at! > a.responded_at! ? 1 : -1))
    .slice(0, 8);

  return (
    <div>
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-5">
        <StatCard label="TOTAL INVITED" value={total} color="#2B0306" />
        <StatCard label="ATTENDING" value={attending} color="#2E7D32" />
        <StatCard label="DECLINED" value={declined} color="#B00020" />
        <StatCard label="PENDING" value={pending} color="#B8860B" />
        <StatCard label="TOTAL GUESTS" value={guests} color="#C9A35A" />
      </div>

      <div className="mt-8 luxe-card">
        <span className="corner-bl" />
        <span className="corner-br" />
        <div className="luxe-inset" />
        <div className="relative z-10">
          <p className="font-label text-[11px]" style={{ color: "#8C7A6B", letterSpacing: "0.3em" }}>
            RESPONSE RATE
          </p>
          <div className="mt-4 h-4 w-full flex overflow-hidden rounded-full border" style={{ borderColor: "#C9A35A" }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct(attending)}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              style={{ background: "#2E7D32" }}
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct(declined)}%` }}
              transition={{ duration: 1, delay: 0.2 }}
              style={{ background: "#B00020" }}
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct(pending)}%` }}
              transition={{ duration: 1, delay: 0.4 }}
              style={{ background: "#B8860B" }}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-4 font-label text-[11px]" style={{ color: "#2B1A14" }}>
            <span>● Attending {pct(attending).toFixed(0)}%</span>
            <span>● Declined {pct(declined).toFixed(0)}%</span>
            <span>● Pending {pct(pending).toFixed(0)}%</span>
          </div>
        </div>
      </div>

      <div className="mt-8 luxe-card">
        <span className="corner-bl" />
        <span className="corner-br" />
        <div className="luxe-inset" />
        <div className="relative z-10">
          <p className="font-label text-[11px]" style={{ color: "#8C7A6B", letterSpacing: "0.3em" }}>
            RECENT RESPONSES
          </p>
          {recent.length === 0 ? (
            <p className="font-body italic mt-4" style={{ color: "#8C7A6B" }}>No responses yet.</p>
          ) : (
            <ul className="mt-4 divide-y" style={{ borderColor: "rgba(201,163,90,0.2)" }}>
              {recent.map((r) => (
                <li key={r.id} className="flex justify-between items-center py-3">
                  <div>
                    <p className="font-body text-base" style={{ color: "#2B1A14" }}>{r.name}</p>
                    <p className="font-label text-[10px]" style={{ color: "#8C7A6B" }}>
                      {new Date(r.responded_at!).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className="font-label text-[10px] px-3 py-1 rounded-full"
                    style={{
                      background:
                        r.rsvp === "attending" ? "rgba(46,125,50,0.12)" : "rgba(176,0,32,0.12)",
                      color: r.rsvp === "attending" ? "#2E7D32" : "#B00020",
                      letterSpacing: "0.2em",
                    }}
                  >
                    {r.rsvp.toUpperCase()}
                    {r.rsvp === "attending" ? ` · ${r.guest_count}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
