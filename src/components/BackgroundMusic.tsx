import { useEffect, useRef } from "react";

/**
 * Plays /khwabida.mp3 (local, in /public) after first user interaction.
 * Works on Android, iOS, and desktop. No visible controls.
 */
export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/khwabida.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.setAttribute("playsinline", "");
    // Some mobile browsers need a non-zero volume at play() time.
    audio.volume = 0.55;
    audioRef.current = audio;

    let started = false;

    const cleanupListeners = () => {
      window.removeEventListener("pointerdown", start, true);
      window.removeEventListener("touchstart", start, true);
      window.removeEventListener("click", start, true);
      window.removeEventListener("keydown", start, true);
    };

    // MUST be synchronous within the user gesture — no awaits before .play()
    function start() {
      if (started) return;
      // Call play() immediately, inside the gesture context.
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          started = true;
          cleanupListeners();
        }).catch(() => {
          // Playback rejected — keep listeners for next interaction.
        });
      } else {
        started = true;
        cleanupListeners();
      }
    }

    // Capture phase so nothing can stopPropagation before we hear it.
    window.addEventListener("pointerdown", start, true);
    window.addEventListener("touchstart", start, true);
    window.addEventListener("click", start, true);
    window.addEventListener("keydown", start, true);

    const onVis = () => {
      if (document.hidden) audio.pause();
      else if (started) audio.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cleanupListeners();
      document.removeEventListener("visibilitychange", onVis);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  return null;
}
