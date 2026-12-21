import type { CharId, Clue, SessionRecord } from "./types";
import { CHARACTERS } from "./characters";

export const byId = (id: CharId) => CHARACTERS.find((c) => c.id === id)!;
export const rand = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
export const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);
export const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// One plain-language line per clue for the debrief screen.
export function clueVerdict(clue: Clue, aiId: CharId, decoyId: CharId): string {
  if (clue.observations.some((o) => o.source === "hint"))
    return "The observer's hint: that person was confirmed human.";
  const ai = clue.observations.find((o) => o.characterId === aiId);
  const decoy = clue.observations.find(
    (o) => o.characterId === decoyId && o.source === "decoy",
  );
  const odd = clue.observations.filter((o) => o.source === "human-odd");
  const parts: string[] = [];
  if (ai?.source === "ai-tell")
    parts.push(`a real tell: ${byId(aiId).name} slipped here`);
  else if (ai?.source === "ai-passed")
    parts.push(`${byId(aiId).name} passed this one, nothing to catch`);
  else if (!ai) parts.push("a human, no direct signal about the machine");
  if (decoy)
    parts.push(`${byId(decoyId).name}'s odd reaction was the red herring`);
  for (const o of odd)
    parts.push(`${byId(o.characterId).name} seemed odd but was just human`);
  const text = parts.join("; ");
  return text.charAt(0).toUpperCase() + text.slice(1) + ".";
}

/* Archive display helpers — derived only from the fields already saved. */
export function sessionTimestamp(s: SessionRecord): number {
  const raw = s.value.at ?? s.created_at;
  const t = raw ? Date.parse(raw) : NaN;
  return Number.isFinite(t) ? t : 0;
}
export function formatSessionWhen(s: SessionRecord): string {
  const t = sessionTimestamp(s);
  if (!t) return "date not recorded";
  const d = new Date(t);
  const date = d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
  const time = d.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${date} · ${time}`;
}
export function shortTopic(topic?: string): string {
  if (!topic) return "topic not recorded";
  const t = topic.toLowerCase();
  if (t.includes("lie")) return "lying to protect feelings";
  if (t.includes("cinnamon")) return "cinnamon rolls at home";
  if (t.includes("memory")) return "erasing your worst memory";
  if (t.includes("angry") || t.includes("anger"))
    return "trusting people who never get angry";
  const cleaned = topic.replace(/[?.!]+$/, "").trim();
  return cleaned.length > 48 ? `${cleaned.slice(0, 47).trimEnd()}…` : cleaned;
}
