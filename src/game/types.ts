
export type CharId = "mara" | "elias" | "june" | "victor" | "ren";
export type TopicId = "lie" | "cinnamon" | "memory" | "anger";
export type Mark = "suspect" | "clear" | "unsure";

export interface Character {
  id: CharId;
  name: string;
  role: string;
  img: string;
  trait: string;
  genericHuman: string[];
  genericAI: string[];
  topic: Record<TopicId, { human: string; ai: string }>;
  coffeeHuman: string[];
  coffeeAI: string[];
  personalHuman: string[];
  personalAI: string[];
  phoneHuman: string[];
  phoneAI: string[];
  startleHuman: string[];
  startleAI: string[];
  hidingHuman: string;
  hidingAI: string;
  letterHuman: string;
  letterAI: string;
  tells: string[];
  misread: string;
}

export interface Line {
  id: number;
  speaker: CharId;
  text: string;
}
// What a clue observation really was. Only shown to the player at the end.
export type ClueSource =
  | "ai-tell"
  | "ai-passed"
  | "decoy"
  | "human-odd"
  | "human"
  | "hint";
export interface Clue {
  id: number;
  title: string;
  body: string;
  note: string;
  observations: { characterId: CharId; text: string; source: ClueSource }[];
  pinned: boolean;
}

export interface SessionRecord {
  id: string;
  created_at?: string;
  value: {
    result?: string;
    aiName?: string;
    accusedName?: string;
    topic?: string;
    score?: number;
    at?: string;
  };
}

export type ProbeKind = "coffee" | "personal" | "phone" | "startle";
