
// First-run tutorial. Shown once automatically, reopen with HOW TO PLAY.
export const TUTORIAL_KEY = "fifth-chair-tutorial-seen";
export function tutorialSeen(): boolean {
  try {
    return localStorage.getItem(TUTORIAL_KEY) === "1";
  } catch {
    return false;
  }
}
export function markTutorialSeen() {
  try {
    localStorage.setItem(TUTORIAL_KEY, "1");
  } catch {
    // Private browsing: the tutorial may show again next time. Harmless.
  }
}
export const TUTORIAL_STEPS: { title: string; body: string }[] = [
  {
    title: "Find the machine.",
    body: "Five people sit around the table. Four are human. One is a machine built to pass as one of them. You have five minutes and a single accusation, so make it count.",
  },
  {
    title: "Listen first.",
    body: "They debate a topic. Notice what people say about their own lives: names, places, years, family. Real people repeat themselves and change their minds. Keep track, because the machine's story is the one that quietly stops adding up.",
  },
  {
    title: "Probe, within limits.",
    body: "You have 4 tokens. Serve coffee or drop a glass to watch everyone at once, or take one person aside (you choose the question) or check one person's phone. Each probe costs a token and 30 seconds, and each person can be probed once.",
  },
  {
    title: "Cross-check, don't convict.",
    body: "Compare every clue with the chat and with each other: a real person keeps the same names everywhere. But one odd answer proves little. The machine sometimes passes a probe, and humans can act strangely. Look for clues that agree, and mark people suspect, unsure or clear in your notes.",
  },
  {
    title: "Hints and the verdict.",
    body: "Spend a token to ask the observer, who rules out one person as human with no time cost. When you are ready, make your accusation. It is final, and unspent tokens and time left raise your score.",
  },
];
