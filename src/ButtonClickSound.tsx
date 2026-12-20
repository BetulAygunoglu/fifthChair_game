import { useEffect } from "react";

const CLICK_SOUND_URL =
  "https://audiocdn.epidemicsound.com/lqmp3/01HY1C21MBT83VFRQ7RCYV50YK.mp3";

export default function ButtonClickSound() {
  useEffect(() => {
    const playClickSound = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest("button")) return;

      const button = target.closest("button");
      if (!button || button.disabled) return;
      if (button.hasAttribute("data-no-click-sound")) return;

      const sound = new Audio(CLICK_SOUND_URL);
      sound.volume = 0.45;
      void sound.play().catch(() => {
        // Browsers can reject playback if the interaction was not recognized.
      });
    };

    document.addEventListener("click", playClickSound);
    return () => document.removeEventListener("click", playClickSound);
  }, []);

  return null;
}
