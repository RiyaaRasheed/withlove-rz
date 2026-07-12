import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { supabase } from "../lib/supabase";

type Step = "name" | "choose" | "yes" | "no" | "done";

export function RSVPFlow() {
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [finalStatus, setFinalStatus] = useState<"attending" | "declined">("attending");
  const [finalCount, setFinalCount] = useState(1);

  async function submit(rsvp: "attending" | "declined", guest_count: number) {
    if (!name.trim()) {
      setStep("name");
      return;
    }
    setBusy(true);
    const responded_at = new Date().toISOString();
    const { error } = await supabase.from("invitees").insert({
      name: name.trim(),
      rsvp,
      guest_count,
      responded_at,
    });
    setBusy(false);
    if (error) {
      alert(error.message || "Something went wrong. Please try again.");
      return;
    }
    setFinalStatus(rsvp);
    setFinalCount(guest_count);
    setStep("done");
  }

  return (
    <div className="luxe-card mx-auto" style={{ width: "min(92vw, 480px)" }}>
      <span className="corner-bl" />
      <span className="corner-br" />
      <div className="luxe-inset" />
      <div className="shimmer" />
      <div className="relative z-10 text-center">
        <p className="font-label text-[11px]" style={{ color: "#8C7A6B", letterSpacing: "0.3em" }}>
          KINDLY RESPOND
        </p>
        <p className="font-display text-3xl mt-2" style={{ color: "#2B0306" }}>
          Will you join us?
        </p>

        <AnimatePresence mode="wait">
          {step === "name" && (
            <motion.div
              key="name"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-6"
            >
              <p className="font-body text-base" style={{ color: "#2B1A14" }}>
                Please share your name to begin.
              </p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-4 w-full px-4 py-3 font-body border bg-white text-center"
                style={{ borderColor: "#C9A35A", color: "#2B1A14" }}
              />
              <button
                onClick={() => name.trim() && setStep("choose")}
                disabled={!name.trim()}
                className="btn-primary mt-4 disabled:opacity-50"
              >
                Continue
              </button>
            </motion.div>
          )}

          {step === "choose" && (
            <motion.div
              key="choose"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-6 flex gap-3 justify-center flex-wrap"
            >
              <button onClick={() => setStep("yes")} className="btn-primary">
                ✿ Joyfully Accept
              </button>
              <button onClick={() => setStep("no")} className="btn-outline">
                ✧ Regretfully Decline
              </button>
            </motion.div>
          )}

          {step === "yes" && (
            <motion.div
              key="yes"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-6"
            >
              <p className="font-body text-base" style={{ color: "#2B1A14" }}>
                How many will be attending?
              </p>
              <div className="mt-4 flex items-center justify-center gap-4">
                <button
                  onClick={() => setCount((c) => Math.max(1, c - 1))}
                  className="w-11 h-11 rounded-full border font-display text-2xl"
                  style={{ borderColor: "#C9A35A", color: "#2B0306" }}
                >
                  −
                </button>
                <div
                  className="font-display"
                  style={{ fontSize: 48, color: "#2B0306", minWidth: 60 }}
                >
                  {count}
                </div>
                <button
                  onClick={() => setCount((c) => Math.min(20, c + 1))}
                  className="w-11 h-11 rounded-full border font-display text-2xl"
                  style={{ borderColor: "#C9A35A", color: "#2B0306" }}
                >
                  +
                </button>
              </div>
              <div className="mt-6 flex gap-3 justify-center">
                <button onClick={() => setStep("choose")} className="btn-outline">
                  Back
                </button>
                <button
                  onClick={() => submit("attending", count)}
                  disabled={busy}
                  className="btn-primary"
                >
                  {busy ? "..." : "Confirm"}
                </button>
              </div>
            </motion.div>
          )}

          {step === "no" && (
            <motion.div
              key="no"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-6"
            >
              <p className="font-body text-base" style={{ color: "#2B1A14" }}>
                We're sorry you can't be with us. Your prayers will still bless our day.
              </p>
              <div className="mt-6 flex gap-3 justify-center">
                <button onClick={() => setStep("choose")} className="btn-outline">
                  Back
                </button>
                <button
                  onClick={() => submit("declined", 0)}
                  disabled={busy}
                  className="btn-primary"
                >
                  {busy ? "..." : "Confirm"}
                </button>
              </div>
            </motion.div>
          )}

          {step === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
            >
              {finalStatus === "attending" ? (
                <>
                  <p className="font-display text-3xl" style={{ color: "#2B0306" }}>
                    Jazakallah Khair
                  </p>
                  <p className="font-body text-base mt-2" style={{ color: "#2B1A14" }}>
                    Your presence for {finalCount} guest
                    {finalCount === 1 ? "" : "s"} has been noted. We look forward to celebrating with you.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-display text-3xl" style={{ color: "#2B0306" }}>
                    Thank You
                  </p>
                  <p className="font-body text-base mt-2" style={{ color: "#2B1A14" }}>
                    We will miss you. Please keep us in your prayers.
                  </p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
