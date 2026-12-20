import type { CharId, TopicId } from "./App";

type Probe = "phone" | "coffee" | "aside" | "glass" | "hint";
type ProbeCharacter = CharId | "all";
type PostHogClient = typeof import("posthog-js").default;
type AnalyticsProperties = Record<string, string | number | boolean>;

let client: PostHogClient | null = null;
let loading = false;
const pendingEvents: { event: string; properties: AnalyticsProperties }[] = [];

export function initAnalytics() {
  const key = import.meta.env.VITE_POSTHOG_KEY;
  if (!key || client || loading) return;

  loading = true;
  void import("posthog-js")
    .then(({ default: posthog }) => {
      posthog.init(key, {
        api_host:
          import.meta.env.VITE_POSTHOG_HOST || "https://eu.i.posthog.com",
        autocapture: false,
        capture_pageview: false,
      });
      client = posthog;
      loading = false;
      for (const { event, properties } of pendingEvents.splice(0)) {
        client.capture(event, properties);
      }
    })
    .catch((error: unknown) => {
      loading = false;
      pendingEvents.length = 0;
      console.error("PostHog initialization failed", error);
    });
}

function capture(event: string, properties: AnalyticsProperties) {
  if (client) {
    client.capture(event, properties);
  } else if (loading) {
    pendingEvents.push({ event, properties });
  }
}

export const track = {
  gameStarted(topic: TopicId): void {
    capture("game_started", { topic });
  },
  probeUsed(
    probe: Probe,
    character: ProbeCharacter,
    tokensLeft: number,
    question?: number,
  ): void {
    capture("probe_used", {
      probe,
      character,
      tokens_left: tokensLeft,
      // Which aside question (index into QUESTIONS) the player chose.
      ...(question === undefined ? {} : { question }),
    });
  },
  disturbClicked(character: CharId): void {
    capture("disturb_clicked", { character });
  },
  accused({
    character,
    aiCharacter,
    topic,
    timeLeft,
    probesUsed,
  }: {
    character: CharId;
    aiCharacter: CharId;
    topic: TopicId;
    timeLeft: number;
    probesUsed: number;
  }): void {
    capture("accused", {
      character,
      correct: character === aiCharacter,
      topic,
      time_left: timeLeft,
      probes_used: probesUsed,
    });
  },
  gameReplayed(wasCorrect: boolean): void {
    capture("game_replayed", { was_correct: wasCorrect });
  },
};
