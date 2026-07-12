import { useEffect, useRef } from "react";

/**
 * Plays /khwabida.mp3 (local, in /public) after first user interaction.
 * No visible controls. Fades volume in smoothly.
 */
export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio("/khwabida.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    audioRef.current = audio;

    const fadeIn = () => {
      const target = 0.55;
      const step = 0.02;
      const iv = window.setInterval(() => {
        if (!audioRef.current) return window.clearInterval(iv);
        const next = Math.min(target, audioRef.current.volume + step);
        audioRef.current.volume = next;
        if (next >= target) window.clearInterval(iv);
      }, 90);
    };

    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      audio.play().then(fadeIn).catch(() => {
        // If autoplay fails silently, next interaction will retry
        startedRef.current = false;
      });
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      window.removeEventListener("touchstart", start);
    };

    window.addEventListener("pointerdown", start, { once: false });
    window.addEventListener("keydown", start, { once: false });
    window.addEventListener("touchstart", start, { once: false });

    const onVis = () => {
      if (document.hidden) audio.pause();
      else if (startedRef.current) audio.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      window.removeEventListener("touchstart", start);
      document.removeEventListener("visibilitychange", onVis);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  return null;
}
