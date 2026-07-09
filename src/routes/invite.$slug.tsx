import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase, type Invitee } from "../lib/supabase";
import { CONTENT } from "../lib/content";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { FloatingElements } from "../components/FloatingElements";
import { Loader } from "../components/Loader";
import { Countdown } from "../components/Countdown";
import { EventCard } from "../components/EventCard";
import { RSVPFlow } from "../components/RSVPFlow";
import { WhatsAppShare } from "../components/WhatsAppShare";
import { Reveal } from "../components/Reveal";
import { motion } from "framer-motion";

export const Route = createFileRoute("/invite/$slug")({
  component: InvitePage,
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#F8F1E7" }}>
      <p className="font-body" style={{ color: "#2B1A14" }}>{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ background: "#F8F1E7" }}>
      <div className="text-center">
        <p className="font-display text-5xl" style={{ color: "#2B0306" }}>Invitation not found</p>
        <p className="font-body mt-3" style={{ color: "#8C7A6B" }}>
          This invitation link is invalid or has been removed.
        </p>
      </div>
    </div>
  ),
  loader: async ({ params }) => {
    const { data, error } = await supabase
      .from("invitees")
      .select("*")
      .eq("slug", params.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) throw notFound();
    return { invitee: data as Invitee };
  },
});

function InvitePage() {
  const { invitee: initial } = Route.useLoaderData();
  const [invitee, setInvitee] = useState<Invitee>(initial);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = `${invitee.name} — Nikah Invitation`;
  }, [invitee.name]);

  return (
    <>
      <AnimatedBackground />
      <FloatingElements />
      {loading && <Loader onDone={() => setLoading(false)} />}

      <div className="relative min-h-screen w-full mx-auto px-4 py-10 sm:py-16" style={{ maxWidth: 720 }}>
        {/* HERO */}
        <div className="flex flex-col items-center text-center gap-4 sm:gap-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: loading ? 0 : 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.0 }}
            className="font-arabic text-xl sm:text-2xl"
            style={{ color: "#2B0306" }}
          >
            {CONTENT.openingArabic}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: loading ? 0 : 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-body italic text-sm sm:text-base"
            style={{ color: "#8C7A6B" }}
          >
            {CONTENT.openingTranslation}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: loading ? 0 : 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-label text-[11px] mt-6"
            style={{ color: "#8C7A6B", letterSpacing: "0.4em" }}
          >
            YOU'RE INVITED, {invitee.name.toUpperCase()}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: loading ? 0 : 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="w-24 h-px my-2"
            style={{ background: "linear-gradient(to right, transparent, #C9A35A, transparent)" }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: loading ? 0 : 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <p
              className="font-display leading-none"
              style={{ fontSize: "clamp(56px, 14vw, 110px)", color: "#2B0306" }}
            >
              {CONTENT.honoree1.name}
            </p>
            <p className="font-body text-xs sm:text-sm mt-1" style={{ color: "#8C7A6B" }}>
              {CONTENT.honoree1.sub}
            </p>
            <p
              className="font-script my-2"
              style={{ fontSize: "clamp(48px, 12vw, 80px)", color: "#C9A35A" }}
            >
              {CONTENT.connector}
            </p>
            <p
              className="font-display leading-none"
              style={{ fontSize: "clamp(56px, 14vw, 110px)", color: "#2B0306" }}
            >
              {CONTENT.honoree2.name}
            </p>
            <p className="font-body text-xs sm:text-sm mt-1" style={{ color: "#8C7A6B" }}>
              {CONTENT.honoree2.sub}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: loading ? 0 : 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25 }}
            className="font-arabic text-2xl mt-4"
            style={{ color: "#C9A35A" }}
          >
            {CONTENT.culturalPhrase}
          </motion.p>
        </div>

        {/* BODY */}
        <Reveal className="mt-16 text-center">
          <p className="font-label text-[11px]" style={{ color: "#8C7A6B", letterSpacing: "0.4em" }}>
            {CONTENT.hosts.toUpperCase()}
          </p>
          <p className="font-body italic text-lg mt-4 leading-relaxed max-w-xl mx-auto" style={{ color: "#2B1A14" }}>
            {CONTENT.body}
          </p>
        </Reveal>

        {/* COUNTDOWN */}
        <Reveal className="mt-16">
          <p
            className="font-label text-[11px] text-center mb-6"
            style={{ color: "#8C7A6B", letterSpacing: "0.4em" }}
          >
            THE BLESSED DAY AWAITS
          </p>
          <Countdown iso={CONTENT.event.iso} />
        </Reveal>

        {/* EVENT CARD */}
        <Reveal className="mt-16">
          <p
            className="font-label text-[11px] text-center mb-6"
            style={{ color: "#8C7A6B", letterSpacing: "0.4em" }}
          >
            CEREMONY DETAILS
          </p>
          <EventCard />
        </Reveal>

        {/* Note: the brief mentions "two event cards" — showing the same ceremony
            twice would be misleading. If additional events (reception, etc.) are
            added, another EventCard renders here in the same style. */}

        {/* RSVP */}
        <Reveal className="mt-16">
          <RSVPFlow invitee={invitee} onUpdated={setInvitee} />
        </Reveal>

        {/* WHATSAPP SHARE */}
        <Reveal className="mt-10 max-w-md mx-auto">
          <WhatsAppShare name={invitee.name} slug={invitee.slug} />
        </Reveal>

        {/* CLOSING */}
        <Reveal className="mt-16 text-center">
          <p className="font-body italic text-base leading-relaxed max-w-xl mx-auto" style={{ color: "#2B1A14" }}>
            {CONTENT.closingBlessing}
          </p>
          <p className="font-arabic text-3xl mt-6" style={{ color: "#C9A35A" }}>
            {CONTENT.closingScript}
          </p>
          <p className="font-label text-xs mt-1" style={{ color: "#8C7A6B", letterSpacing: "0.3em" }}>
            {CONTENT.closingWord.toUpperCase()}
          </p>
        </Reveal>

        {/* FOOTER */}
        <Reveal className="mt-16 text-center pb-10">
          <div
            className="w-24 h-px mx-auto mb-4"
            style={{ background: "linear-gradient(to right, transparent, #C9A35A, transparent)" }}
          />
          <p className="font-script text-2xl" style={{ color: "#2B0306" }}>
            {CONTENT.footerTagline}
          </p>
        </Reveal>
      </div>
    </>
  );
}
