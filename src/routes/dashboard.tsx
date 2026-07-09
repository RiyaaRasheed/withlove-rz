import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { supabase, type Invitee } from "../lib/supabase";
import { CONTENT } from "../lib/content";
import { Overview } from "../components/dashboard/Overview";
import { AllInvitees } from "../components/dashboard/AllInvitees";
import { AddImport } from "../components/dashboard/AddImport";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

type Tab = "overview" | "all" | "add";

function Dashboard() {
  const [invitees, setInvitees] = useState<Invitee[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("overview");
  const [err, setErr] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("invitees")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setErr(error.message);
    else setInvitees((data as Invitee[]) || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const tabs: { key: Tab; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "all", label: "All Invitees" },
    { key: "add", label: "Add & Import" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#F8F1E7" }}>
      {/* Header */}
      <div className="dash-header px-6 py-6 flex flex-wrap justify-between items-center gap-3 border-b" style={{ borderColor: "rgba(201,163,90,0.3)" }}>
        <div>
          <p className="font-label text-[10px]" style={{ color: "#C9A35A", letterSpacing: "0.3em" }}>
            {CONTENT.eventType.toUpperCase()}
          </p>
          <p className="font-display text-3xl mt-1" style={{ color: "#F8F1E7" }}>
            {CONTENT.honoree1.name} & {CONTENT.honoree2.name}
          </p>
        </div>
        <div className="text-right">
          <p className="font-label text-[10px]" style={{ color: "#C9A35A", letterSpacing: "0.3em" }}>
            EVENT DATE
          </p>
          <p className="font-body text-lg" style={{ color: "#F8F1E7" }}>
            {CONTENT.event.date}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 sm:px-6 pt-6 max-w-6xl mx-auto">
        <div className="flex gap-2 flex-wrap border-b pb-1" style={{ borderColor: "rgba(201,163,90,0.3)" }}>
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="font-label text-xs px-4 py-2 transition-all"
              style={{
                color: tab === t.key ? "#2B0306" : "#8C7A6B",
                borderBottom: tab === t.key ? "2px solid #2B0306" : "2px solid transparent",
                letterSpacing: "0.2em",
              }}
            >
              {t.label.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="py-6">
          {err && (
            <div className="mb-6 p-4 border" style={{ borderColor: "#B00020", color: "#B00020" }}>
              {err}. Make sure the invitees table exists in your database.
            </div>
          )}
          {loading ? (
            <p className="font-body italic" style={{ color: "#8C7A6B" }}>Loading...</p>
          ) : (
            <>
              {tab === "overview" && <Overview invitees={invitees} />}
              {tab === "all" && <AllInvitees invitees={invitees} refresh={load} />}
              {tab === "add" && <AddImport refresh={load} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
