import { useEffect, useRef } from "react";

const NOTIFICATION_SOUND_URL =
  "https://audiocdn.epidemicsound.com/lqmp3/01KJFJH5P0K59Q0XB7YABNGTFG.mp3";

interface TranscriptLine {
  id: number;
}

export default function TranscriptNotificationSound({
  transcript,
}: {
  transcript: TranscriptLine[];
}) {
  const lastLineIdRef = useRef(0);

  useEffect(() => {
    const newLines = transcript.filter(
      (line) => line.id > lastLineIdRef.current,
    );
    if (newLines.length === 0) return;

    lastLineIdRef.current = Math.max(...newLines.map((line) => line.id));

    for (const _line of newLines) {
      const sound = new Audio(NOTIFICATION_SOUND_URL);
      sound.volume = 0.35;
      void sound.play().catch(() => {
        // Browsers can reject playback until the player has a user gesture.
      });
    }
  }, [transcript]);

  return null;
}
