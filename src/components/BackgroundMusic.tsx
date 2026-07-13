import { useEffect, useRef } from "react";

/**
 * Plays /khwabida.mp3 (local, in /public) after the guest's FIRST interaction
 * anywhere on the page — pointerdown, touchstart, or click on any area
 * (hero, countdown, cards, empty space). Fully hidden, no controls.
 */
export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/khwabida.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.setAttribute("playsinline", "");
    audio.crossOrigin = "anonymous";
    audio.volume = 0.55;
    audio.load();
    audioRef.current = audio;

    let started = false;

    const events: Array<keyof WindowEventMap> = [
      "pointerdown",
      "touchstart",
      "click",
      "keydown",
    ];

    const cleanup = () => {
      events.forEach((ev) => {
        window.removeEventListener(ev, start, true);
        document.removeEventListener(ev, start as EventListener, true);
      });
    };

    // MUST run synchronously inside the user gesture — no awaits before .play()
    function start() {
      if (started) return;
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          started = true;
          cleanup();
        }).catch(() => {
          // Playback rejected — keep listeners so the next tap retries.
        });
      } else {
        started = true;
        cleanup();
      }
    }

    // Attach on BOTH window and document in the capture phase so we fire on
    // the very first interaction anywhere — before any child handler can
    // stopPropagation, and regardless of overlays.
    events.forEach((ev) => {
      window.addEventListener(ev, start, true);
      document.addEventListener(ev, start as EventListener, true);
    });

    const onVis = () => {
      if (document.hidden) audio.pause();
      else if (started) audio.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cleanup();
      document.removeEventListener("visibilitychange", onVis);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  return null;
}
