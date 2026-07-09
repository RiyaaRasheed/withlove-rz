import { useState } from "react";
import Papa from "papaparse";
import { supabase } from "../../lib/supabase";
import { slugify } from "../../lib/content";

async function uniqueSlug(name: string): Promise<string> {
  const base = slugify(name);
  let candidate = base;
  let n = 2;
  // Loop until unique
  while (true) {
    const { data } = await supabase
      .from("invitees")
      .select("id")
      .eq("slug", candidate)
      .maybeSingle();
    if (!data) return candidate;
    candidate = `${base}-${n++}`;
  }
}

export function AddImport({ refresh }: { refresh: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [created, setCreated] = useState<{ name: string; slug: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0, errors: 0 });

  const create = async () => {
    if (!name.trim()) return;
    setBusy(true);
    const slug = await uniqueSlug(name);
    const { error } = await supabase
      .from("invitees")
      .insert({ name: name.trim(), slug, phone: phone.trim() || null });
    setBusy(false);
    if (error) return alert(error.message);
    setCreated({ name: name.trim(), slug });
    setName("");
    setPhone("");
    refresh();
  };

  const copy = (slug: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/invite/${slug}`);
  };

  const onFile = (file: File) => {
    setImporting(true);
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const rows = results.data.filter((r) => r.name?.trim());
        setProgress({ done: 0, total: rows.length, errors: 0 });
        let done = 0;
        let errors = 0;
        for (const row of rows) {
          const nm = row.name.trim();
          const ph = (row.phone || "").trim() || null;
          const slug = await uniqueSlug(nm);
          const { error } = await supabase
            .from("invitees")
            .insert({ name: nm, slug, phone: ph });
          if (error) errors++;
          done++;
          setProgress({ done, total: rows.length, errors });
        }
        setImporting(false);
        refresh();
      },
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* LEFT: Add single */}
      <div className="luxe-card">
        <span className="corner-bl" />
        <span className="corner-br" />
        <div className="luxe-inset" />
        <div className="relative z-10">
          <p className="font-label text-[11px]" style={{ color: "#8C7A6B", letterSpacing: "0.3em" }}>
            ADD SINGLE INVITEE
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name *"
              className="px-4 py-3 font-body border bg-white"
              style={{ borderColor: "#C9A35A", color: "#2B1A14" }}
            />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="WhatsApp number (optional, e.g. 919876543210)"
              className="px-4 py-3 font-body border bg-white"
              style={{ borderColor: "#C9A35A", color: "#2B1A14" }}
            />
            <button
              onClick={create}
              disabled={busy || !name.trim()}
              className="btn-primary disabled:opacity-50"
            >
              {busy ? "Creating..." : "Create Invitation"}
            </button>
          </div>
          {created && (
            <div className="mt-6 p-4 border" style={{ borderColor: "#C9A35A", background: "rgba(201,163,90,0.06)" }}>
              <p className="font-label text-[10px]" style={{ color: "#8C7A6B", letterSpacing: "0.2em" }}>
                LINK FOR {created.name.toUpperCase()}
              </p>
              <p className="font-body break-all mt-1" style={{ color: "#2B0306" }}>
                {typeof window !== "undefined" ? window.location.origin : ""}/invite/{created.slug}
              </p>
              <button onClick={() => copy(created.slug)} className="btn-outline mt-3">
                Copy Link
              </button>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: CSV import */}
      <div className="luxe-card">
        <span className="corner-bl" />
        <span className="corner-br" />
        <div className="luxe-inset" />
        <div className="relative z-10">
          <p className="font-label text-[11px]" style={{ color: "#8C7A6B", letterSpacing: "0.3em" }}>
            BULK IMPORT FROM CSV
          </p>
          <label
            className="mt-4 flex flex-col items-center justify-center border-2 border-dashed py-10 cursor-pointer"
            style={{ borderColor: "#C9A35A" }}
          >
            <input
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
            />
            <p className="font-display text-3xl" style={{ color: "#2B0306" }}>⇪</p>
            <p className="font-label text-[11px] mt-2" style={{ color: "#8C7A6B", letterSpacing: "0.3em" }}>
              CLICK TO UPLOAD .CSV
            </p>
          </label>
          {importing && (
            <div className="mt-4">
              <p className="font-label text-[10px]" style={{ color: "#8C7A6B", letterSpacing: "0.2em" }}>
                IMPORTING {progress.done} / {progress.total} · ERRORS {progress.errors}
              </p>
              <div className="h-2 bg-white border mt-2" style={{ borderColor: "#C9A35A" }}>
                <div
                  className="h-full transition-all"
                  style={{
                    background: "#2B0306",
                    width: `${progress.total ? (progress.done / progress.total) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          )}
          {!importing && progress.total > 0 && (
            <p className="font-body mt-3" style={{ color: "#2E7D32" }}>
              Imported {progress.done - progress.errors} of {progress.total}.
              {progress.errors > 0 && ` (${progress.errors} failed — likely duplicates)`}
            </p>
          )}
          <p className="font-label text-[10px] mt-6" style={{ color: "#8C7A6B", letterSpacing: "0.2em" }}>
            SAMPLE FORMAT
          </p>
          <pre className="mt-2 p-3 text-xs font-mono bg-white border overflow-x-auto" style={{ borderColor: "#C9A35A", color: "#2B1A14" }}>
{`name,phone
Ahmed Khan,919876543210
Fatima Ali,919812345678
Yusuf Rahman,`}
          </pre>
        </div>
      </div>
    </div>
  );
}
