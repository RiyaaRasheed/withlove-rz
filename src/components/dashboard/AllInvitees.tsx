import { useMemo, useState } from "react";
import { supabase, type Invitee } from "../../lib/supabase";
import { buildWhatsAppMessage } from "../../lib/content";

type Filter = "all" | "pending" | "attending" | "declined";

export function AllInvitees({ invitees, refresh }: { invitees: Invitee[]; refresh: () => void }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [origin, setOrigin] = useState("");

  useMemoOnce(() => setOrigin(window.location.origin));

  const filtered = useMemo(() => {
    return invitees.filter((i) => {
      if (filter !== "all" && i.rsvp !== filter) return false;
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return i.name.toLowerCase().includes(q) || i.slug.toLowerCase().includes(q);
    });
  }, [invitees, query, filter]);

  const link = (slug: string) => `${origin}/invite/${slug}`;

  const shareWA = (i: Invitee) => {
    const msg = buildWhatsAppMessage(i.name, link(i.slug));
    const base = i.phone
      ? `https://wa.me/${i.phone.replace(/\D/g, "")}?text=`
      : `https://wa.me/?text=`;
    window.open(base + encodeURIComponent(msg), "_blank");
  };

  const copy = (slug: string) => {
    navigator.clipboard.writeText(link(slug));
  };

  const del = async (i: Invitee) => {
    if (!confirm(`Delete invitation for ${i.name}?`)) return;
    const { error } = await supabase.from("invitees").delete().eq("id", i.id);
    if (error) alert(error.message);
    else refresh();
  };

  const pills: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "attending", label: "Attending" },
    { key: "declined", label: "Declined" },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or slug..."
          className="flex-1 min-w-[200px] px-4 py-3 font-body border bg-white"
          style={{ borderColor: "#C9A35A", color: "#2B1A14" }}
        />
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {pills.map((p) => (
          <button
            key={p.key}
            onClick={() => setFilter(p.key)}
            className="font-label text-[11px] px-4 py-2 rounded-full border transition-all"
            style={{
              borderColor: filter === p.key ? "#2B0306" : "#C9A35A",
              background: filter === p.key ? "#2B0306" : "transparent",
              color: filter === p.key ? "#F8F1E7" : "#2B0306",
              letterSpacing: "0.2em",
            }}
          >
            {p.label.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto luxe-card">
        <span className="corner-bl" />
        <span className="corner-br" />
        <div className="luxe-inset" />
        <table className="relative z-10 w-full text-left">
          <thead>
            <tr className="font-label text-[10px]" style={{ color: "#8C7A6B", letterSpacing: "0.2em" }}>
              <th className="py-3 pr-4">NAME</th>
              <th className="py-3 pr-4">LINK</th>
              <th className="py-3 pr-4">RSVP</th>
              <th className="py-3 pr-4">GUESTS</th>
              <th className="py-3 pr-4">RESPONDED</th>
              <th className="py-3 pr-4">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((i) => (
              <tr key={i.id} className="border-t" style={{ borderColor: "rgba(201,163,90,0.2)" }}>
                <td className="py-3 pr-4 font-body" style={{ color: "#2B1A14" }}>{i.name}</td>
                <td className="py-3 pr-4 font-body text-xs" style={{ color: "#8C7A6B" }}>
                  /invite/{i.slug}
                </td>
                <td className="py-3 pr-4">
                  <span
                    className="font-label text-[10px] px-2 py-1 rounded-full"
                    style={{
                      background:
                        i.rsvp === "attending"
                          ? "rgba(46,125,50,0.12)"
                          : i.rsvp === "declined"
                            ? "rgba(176,0,32,0.12)"
                            : "rgba(184,134,11,0.12)",
                      color:
                        i.rsvp === "attending"
                          ? "#2E7D32"
                          : i.rsvp === "declined"
                            ? "#B00020"
                            : "#B8860B",
                    }}
                  >
                    {i.rsvp.toUpperCase()}
                  </span>
                </td>
                <td className="py-3 pr-4 font-body" style={{ color: "#2B1A14" }}>{i.guest_count}</td>
                <td className="py-3 pr-4 font-body text-xs" style={{ color: "#8C7A6B" }}>
                  {i.responded_at ? new Date(i.responded_at).toLocaleDateString() : "—"}
                </td>
                <td className="py-3 pr-4">
                  <div className="flex gap-1.5 flex-wrap">
                    <button
                      onClick={() => shareWA(i)}
                      className="px-2.5 py-1 text-white text-[10px] font-label rounded"
                      style={{ background: "#25D366", letterSpacing: "0.1em" }}
                    >
                      WA
                    </button>
                    <button
                      onClick={() => window.open(link(i.slug), "_blank")}
                      className="px-2.5 py-1 text-[10px] font-label rounded border"
                      style={{ borderColor: "#2B0306", color: "#2B0306", letterSpacing: "0.1em" }}
                    >
                      VIEW
                    </button>
                    <button
                      onClick={() => copy(i.slug)}
                      className="px-2.5 py-1 text-[10px] font-label rounded border"
                      style={{ borderColor: "#C9A35A", color: "#2B0306", letterSpacing: "0.1em" }}
                    >
                      COPY
                    </button>
                    <button
                      onClick={() => del(i)}
                      className="px-2.5 py-1 text-[10px] font-label rounded"
                      style={{ background: "#B00020", color: "#fff", letterSpacing: "0.1em" }}
                    >
                      DEL
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center font-body italic" style={{ color: "#8C7A6B" }}>
                  No invitees match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 font-label text-[10px]" style={{ color: "#8C7A6B", letterSpacing: "0.2em" }}>
        SHOWING {filtered.length} OF {invitees.length}
      </p>
    </div>
  );
}

function useMemoOnce(fn: () => void) {
  useMemo(fn, []);
}
