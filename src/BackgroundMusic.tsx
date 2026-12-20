import { useEffect, useRef, useState } from "react";

// "Forensic Noir" by freeSound-FS - streamed via YouTube (not redistributed).
// Credit required by the artist: https://www.youtube.com/@freeSound-FS
const VIDEO_ID = "nx1tJl76LXE";
const VOLUME = 12; // 0-100. Subtle background level, not foreground music.

declare global { interface Window { YT: any; onYouTubeIframeAPIReady: () => void; } }

export default function BackgroundMusic() {
  const playerRef = useRef<any>(null);
  const startedRef = useRef(false);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const init = () => {
      playerRef.current = new window.YT.Player("bg-music-player", {
        videoId: VIDEO_ID,
        playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: VIDEO_ID, playsinline: 1 },
        events: { onReady: (e: any) => { e.target.setVolume(VOLUME); setReady(true); } },
      });
    };
    if (window.YT?.Player) init();
    else {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
      window.onYouTubeIframeAPIReady = init;
    }
    // Browsers block autoplay with sound. Start on the player's first
    // click anywhere (in practice: ENTER THE ROOM), inside the gesture.
    const start = () => {
      if (startedRef.current || !playerRef.current?.playVideo) return;
      startedRef.current = true;
      playerRef.current.setVolume(VOLUME);
      playerRef.current.playVideo();
    };
    window.addEventListener("pointerdown", start);
    return () => window.removeEventListener("pointerdown", start);
  }, []);

  const toggle = () => {
    const p = playerRef.current; if (!p) return;
    if (muted) { p.unMute(); p.setVolume(VOLUME); p.playVideo(); }
    else p.mute();
    setMuted(!muted);
  };

  return (
    <>
      {/* Player must stay in the DOM and visible-ish for YouTube; keep it tiny and off-corner */}
      <div aria-hidden className="pointer-events-none fixed bottom-0 right-0 h-px w-px overflow-hidden opacity-0">
        <div id="bg-music-player" />
      </div>
      <div className="fixed bottom-3 right-3 z-50 flex items-center gap-2">
        <a href="https://www.youtube.com/watch?v=nx1tJl76LXE" target="_blank" rel="noreferrer"
           className="hidden text-[10px] tracking-widest text-[var(--faint)] hover:text-[var(--muted)] sm:block">
          MUSIC: FORENSIC NOIR · @freeSound-FS
        </a>
        <button type="button" onClick={toggle} disabled={!ready}
          className="border border-[var(--line)] bg-black/70 px-3 py-2 text-[11px] tracking-[0.2em] text-[var(--muted)] hover:border-[var(--amber)] hover:text-[var(--amber)] disabled:opacity-40">
          {muted ? "♪ MUSIC OFF" : "♪ MUSIC ON"}
        </button>
      </div>
    </>
  );
}
