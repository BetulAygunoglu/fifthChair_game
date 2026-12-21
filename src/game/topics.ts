import type { TopicId } from "./types";

export const TOPICS: {
  id: TopicId;
  title: string;
  followHuman: string[];
  followAI: string[];
}[] = [
  {
    id: "lie",
    title: "Is it ever okay to lie to protect someone's feelings?",
    followHuman: [
      "Wait, I want to change my answer. No — half-change it. Ugh. Ask me again in an hour.",
      "My hands are freezing. Is it cold in here or is that just the topic?",
      "Actually, the worst lie I ever told was about a dog. Not even my dog. I don't know why I said that just now.",
      "You know what, I lied earlier. In this room. Small one. I'm not saying which.",
      "Sorry, I lost the thread — I was thinking about my mum's face when— never mind. Go on.",
    ],
    followAI: [
      "As I mentioned, honesty and kindness both matter. The balance between them is what makes this so interesting.",
      "It's worth considering both perspectives here. Each side has valid points worth respecting.",
      "I think we can all agree feelings deserve protection, and truth deserves respect as well.",
      "Building on what was said, a thoughtful approach considers intention, impact, and timing.",
      "Ultimately, it depends on context. A compassionate approach usually serves everyone best.",
    ],
  },
  {
    id: "cinnamon",
    title: "How do you make cinnamon rolls at home, really?",
    followHuman: [
      "No wait, you put the filling on before— I always mess up the order and it still works. Mostly.",
      "I'm starving now. Who chose this topic? Cruel. Genuinely cruel.",
      "My oven runs hot on the left. Everything I bake leans. Like it's listening.",
      "I once used salt instead of sugar. Once. My family still brings it up at funerals.",
      "The smell though. That smell could get me to confess to anything.",
    ],
    followAI: [
      "As I mentioned, patience and warm dough are key. Good results come from a balanced process.",
      "It's worth considering that everyone has their own method, and each approach has its merits.",
      "I think we can all agree homemade baking creates a wonderful sense of comfort.",
      "Building on what was said, careful timing and quality ingredients make a real difference.",
      "Ultimately, it depends on your taste. A thoughtful approach usually serves everyone best.",
    ],
  },
  {
    id: "memory",
    title: "Would you erase your worst memory?",
    followHuman: [
      "I keep changing my mind mid-sentence. Yes. No. The memory just changed while I was— forget it.",
      "My knee's been bouncing this whole time. Sorry. It does that when I think about— stuff.",
      "There is one I'd erase. I'm not naming it in a room with a camera. No offence.",
      "Actually the worst one isn't even dramatic. It's small. That's why it sticks.",
      "Can we— sorry. I need a second. No, I'm fine. Keep going.",
    ],
    followAI: [
      "As I mentioned, memories shape identity. The balance between healing and holding on is delicate.",
      "It's worth considering both perspectives. Each side of this question has real validity.",
      "I think we can all agree painful memories deserve compassion, whatever we choose.",
      "Building on what was said, a thoughtful approach considers who we'd become without them.",
      "Ultimately, it depends on the person. A compassionate approach usually serves everyone best.",
    ],
  },
  {
    id: "anger",
    title: "Do you trust people who never get angry?",
    followHuman: [
      "I said I trust calm people and then remembered my landlord. So. Revised answer: no.",
      "I'm not angry, I'm— my jaw hurts. I've been clenching it. Fine. Point proven, I guess.",
      "The angriest I ever got was at a printer. A printer. I apologised to it after.",
      "Wait, does crying count as angry? Because then my record is spotless and also terrible.",
      "I trust people who get angry at the right things. Slowly. In traffic, mostly.",
    ],
    followAI: [
      "As I mentioned, calmness can signal maturity. The balance between expression and control matters.",
      "It's worth considering both perspectives. Each temperament has strengths worth respecting.",
      "I think we can all agree emotional honesty and patience both build trust.",
      "Building on what was said, consistency over time is what really earns confidence.",
      "Ultimately, it depends on context. A compassionate approach usually serves everyone best.",
    ],
  },
];

// Chance that the machine passes a probe or event with an ordinary human
// answer. Raise it to make the game harder, lower it to make it easier.
export const AI_PASS_CHANCE = 0.3;

export const QUESTIONS = [
  "Tell me a memory you never tell anyone.",
  "When did you last cry, and what set it off?",
  "What is your earliest memory — the actual first one?",
  "What part of getting older has actually scared you?",
  "Tell me about someone you miss but would never call.",
  "When did you realize you weren’t going to be who you thought you’d be?",
];
