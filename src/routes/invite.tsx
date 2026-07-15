import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CONTENT } from "../lib/content";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { FloatingElements } from "../components/FloatingElements";
import { Loader } from "../components/Loader";
import { Countdown } from "../components/Countdown";
import { EventCard } from "../components/EventCard";
import { RSVPFlow } from "../components/RSVPFlow";
import { Reveal } from "../components/Reveal";
import { motion } from "framer-motion";

export const Route = createFileRoute("/invite")({
  component: InvitePage,
  head: () => ({
    meta: [
      { title: "Nikah Ceremony — Dr. Reema Rasheed & Dr. Zafeer Abdul Hameed" },
      { name: "description", content: "You are cordially invited to the Nikah ceremony of Dr. Reema Rasheed & Dr. Zafeer Abdul Hameed on 8th August 2026." },
      { property: "og:title", content: "Nikah Ceremony — Dr. Reema Rasheed & Dr. Zafeer Abdul Hameed" },
      { property: "og:description", content: "You are cordially invited to the Nikah ceremony of Dr. Reema Rasheed & Dr. Zafeer Abdul Hameed on 8th August 2026." },
    ],
  }),
});

function InvitePage() {
  const [loading, setLoading] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playbackStartedRef = useRef(false);
  const fallbackCleanupRef = useRef<(() => void) | null>(null);

  const removePlaybackFallback = () => {
    fallbackCleanupRef.current?.();
    fallbackCleanupRef.current = null;
  };

  const installPlaybackFallback = () => {
    if (fallbackCleanupRef.current) return;

    const events: Array<keyof WindowEventMap> = ["pointerdown", "touchstart", "click"];
    const retry = () => {
      const audio = audioRef.current;
      if (!audio || playbackStartedRef.current) return;

      try {
        audio.muted = false;
        audio.defaultMuted = false;
        audio.volume = 0.55;
        const result = audio.play();

        if (result && typeof result.then === "function") {
          result
            .then(() => {
              playbackStartedRef.current = true;
              removePlaybackFallback();
            })
            .catch((error) => {
              console.error("Background music fallback failed to start:", error);
            });
          return;
        }

        playbackStartedRef.current = true;
        removePlaybackFallback();
      } catch (error) {
        console.error("Background music fallback failed to start:", error);
      }
    };

    events.forEach((eventName) => {
      window.addEventListener(eventName, retry, true);
      document.addEventListener(eventName, retry as EventListener, true);
    });

    fallbackCleanupRef.current = () => {
      events.forEach((eventName) => {
        window.removeEventListener(eventName, retry, true);
        document.removeEventListener(eventName, retry as EventListener, true);
      });
    };
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.55;
    audio.load();

    const onVisibilityChange = () => {
      if (!playbackStartedRef.current) return;

      if (document.hidden) {
        audio.pause();
        return;
      }

      audio.play().catch((error) => {
        console.error("Background music resume failed:", error);
        installPlaybackFallback();
      });
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      removePlaybackFallback();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      audio.pause();
    };
  }, []);

  const handleEnter = () => {
    const audio = audioRef.current;
    if (!audio) return Promise.reject(new Error("Background audio element is not mounted."));

    if (playbackStartedRef.current && !audio.paused) return undefined;

    try {
      audio.muted = false;
      audio.defaultMuted = false;
      audio.volume = 0.55;

      // IMPORTANT: this is the first side effect from the button gesture.
      // It must stay before animation/state updates so Android/iOS allow playback.
      const result = audio.play();

      if (result && typeof result.then === "function") {
        return result
          .then(() => {
            playbackStartedRef.current = true;
            removePlaybackFallback();
          })
          .catch((error) => {
            console.error("Background music failed to start:", error);
            installPlaybackFallback();
            throw error;
          });
      }

      playbackStartedRef.current = true;
      removePlaybackFallback();
      return undefined;
    } catch (error) {
      console.error("Background music failed to start:", error);
      installPlaybackFallback();
      return Promise.reject(error);
    }
  };

  const contentInert = !dismissed;

  return (
    <>
      <AnimatedBackground />
      <FloatingElements />
      <audio
        ref={audioRef}
        loop
        preload="auto"
        playsInline
        style={{
          position: "fixed",
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: "none",
          left: -9999,
          top: -9999,
        }}
      >
        <source src="/khwabida.mp3" type="audio/mpeg" />
      </audio>

      {loading && (
        <Loader
          onEnter={handleEnter}
          onDismissed={() => {
            setDismissed(true);
            setLoading(false);
          }}
        />
      )}

      <div
        className="relative w-full flex justify-center"
        style={{
          zIndex: 10,
          pointerEvents: contentInert ? "none" : "auto",
          userSelect: contentInert ? "none" : "auto",
          WebkitUserSelect: contentInert ? "none" : "auto",
        }}
        aria-hidden={contentInert}
      >

        <div className="w-full mx-auto px-4 sm:px-6 py-10 sm:py-16" style={{ maxWidth: 720 }}>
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
              YOU ARE CORDIALLY INVITED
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
              className="w-full"
            >
              <p
                className="font-display leading-none"
                style={{ fontSize: "clamp(44px, 11vw, 96px)", color: "#2B0306" }}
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
                style={{ fontSize: "clamp(44px, 11vw, 96px)", color: "#2B0306" }}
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
            <p className="font-label text-[11px] text-center mb-6" style={{ color: "#8C7A6B", letterSpacing: "0.4em" }}>
              THE BLESSED DAY AWAITS
            </p>
            <Countdown iso={CONTENT.event.iso} />
          </Reveal>

          {/* EVENT CARD */}
          <Reveal className="mt-16">
            <p className="font-label text-[11px] text-center mb-6" style={{ color: "#8C7A6B", letterSpacing: "0.4em" }}>
              CEREMONY DETAILS
            </p>
            <EventCard />
          </Reveal>

          {/* RSVP */}
          <Reveal className="mt-16">
            <RSVPFlow />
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
      </div>
    </>
  );
}
