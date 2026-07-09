import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { supabase, type Invitee } from "../lib/supabase";

type Step = "choose" | "yes" | "no" | "done";

export function RSVPFlow({ invitee, onUpdated }: { invitee: Invitee; onUpdated: (i: Invitee) => void }) {
  const initial: Step = invitee.rsvp === "pending" ? "choose" : "done";
  const [step, setStep] = useState<Step>(initial);
  const [count, setCount] = useState(Math.max(1, invitee.guest_count || 1));
  const [busy, setBusy] = useState(false);

  async function submit(rsvp: "attending" | "declined", guest_count: number) {
    setBusy(true);
    const responded_at = new Date().toISOString();
    const { data, error } = await supabase
      .from("invitees")
      .update({ rsvp, guest_count, responded_at })
      .eq("id", invitee.id)
      .select()
      .single();
    setBusy(false);
    if (!error && data) {
      onUpdated(data as Invitee);
      setStep("done");
    } else {
      alert(error?.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <div className="luxe-card mx-auto" style={{ width: "min(90vw, 480px)" }}>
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
              {invitee.rsvp === "attending" ? (
                <>
                  <p className="font-display text-3xl" style={{ color: "#2B0306" }}>
                    Jazakallah Khair
                  </p>
                  <p className="font-body text-base mt-2" style={{ color: "#2B1A14" }}>
                    Your presence for {invitee.guest_count} guest
                    {invitee.guest_count === 1 ? "" : "s"} has been noted. We look forward to celebrating with you.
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
              <button
                onClick={() => setStep("choose")}
                className="font-label text-xs mt-4 underline"
                style={{ color: "#8C7A6B" }}
              >
                CHANGE RESPONSE
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
