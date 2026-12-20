import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  Coffee,
  Smartphone,
  MessagesSquare,
  GlassWater,
  Eye,
  FileText,
  Clock,
  Pin,
  ChevronDown,
  RotateCcw,
  Crosshair,
  ShieldQuestion,
  Mail,
  Hand,
  CircleAlert,
  Stamp,
  Pause,
  Play,
  CircleHelp,
  UserCheck,
} from "lucide-react";
import maraImg from "./assets/98589542cacf5558-image_2e89f1fe14f6.webp";
import eliasImg from "./assets/6868df8c02961b7a-image_18252e1d539f.webp";
import juneImg from "./assets/b0539ec31dad69d0-image_a7a9f9e6b133.webp";
import victorImg from "./assets/b45f9bdef4b26f0f-image_17a873d335c6.webp";
import renImg from "./assets/69d08886edc6e3fb-image_7a494158957a.webp";
import BackgroundMusic from "./BackgroundMusic";
import ButtonClickSound from "./ButtonClickSound";
import TranscriptNotificationSound from "./TranscriptNotificationSound";
import { track } from "./analytics";
import { MAX_HINTS, pickHintTarget } from "./hints";
import roomImg from "./assets/f25a1c013bbd6dc2-image_e6929e24295f.webp";
import coffeePourSoundUrl from "./assets/coffee-pouring-into-a-cup.mp3";
import checkPhoneSoundUrl from "./assets/check-a-phone.mp3";
import takeAsideSoundUrl from "./assets/take-someone-aside.mp3";
import gameWonSoundUrl from "./assets/game-won.mp3";
import gameLostSoundUrl from "./assets/game-lost.mp3";

const GLASS_BREAK_SOUND_URL =
  "https://audiocdn.epidemicsound.com/lqmp3/01KHXV0XG4SKX5GSYX60WSVSPP.mp3";

/* ============================== DATA ============================== */
export type CharId = "mara" | "elias" | "june" | "victor" | "ren";
export type TopicId = "lie" | "cinnamon" | "memory" | "anger";
type Mark = "suspect" | "clear" | "unsure";

interface Character {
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

const TOPICS: {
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

// First-run tutorial. Shown once automatically, reopen with HOW TO PLAY.
const TUTORIAL_KEY = "fifth-chair-tutorial-seen";
function tutorialSeen(): boolean {
  try {
    return localStorage.getItem(TUTORIAL_KEY) === "1";
  } catch {
    return false;
  }
}
function markTutorialSeen() {
  try {
    localStorage.setItem(TUTORIAL_KEY, "1");
  } catch {
    // Private browsing: the tutorial may show again next time. Harmless.
  }
}
const TUTORIAL_STEPS: { title: string; body: string }[] = [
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

// Chance that the machine passes a probe or event with an ordinary human
// answer. Raise it to make the game harder, lower it to make it easier.
const AI_PASS_CHANCE = 0.3;

const QUESTIONS = [
  "Tell me a memory you never tell anyone.",
  "When did you last cry, and what set it off?",
  "What is your earliest memory — the actual first one?",
  "What part of getting older has actually scared you?",
  "Tell me about someone you miss but would never call.",
  "When did you realize you weren’t going to be who you thought you’d be?",
];

const CHARACTERS: Character[] = [
  {
    id: "mara",
    name: "Mara",
    role: "Former ER nurse",
    img: maraImg,
    trait:
      "Emotionally flat. Answers grief the way other people read a bus timetable.",
    genericHuman: [
      "Sorry. What was the question? I was counting the exits. Old habit. Two, by the way.",
      "I don't do small talk well. In the ER small talk is 'stay with me.' Everything else feels… padded.",
      "My hands smell like sanitiser no matter what. Twelve years. It's in the skin now.",
      "That reminded me of a night shift in February. Not a good one. Moving on.",
      "I laughed just then and it surprised me. Haven't heard that sound in a while.",
    ],
    genericAI: [
      "That's a thoughtful point. I think listening carefully to each other matters a lot here.",
      "In my experience as a nurse, compassion and clear communication help people feel safe.",
      "I understand where you're coming from. These conversations can bring up strong feelings.",
      "It's interesting how differently we all process things. Every perspective adds something valuable.",
      "I appreciate everyone sharing so openly. It takes courage to be vulnerable like this.",
    ],
    topic: {
      lie: {
        human:
          "I told a man his wife was 'stable' while we were losing her. I'd do it again. 'Stable' bought him four minutes to hold her hand.",
        ai: "Honesty and kindness both matter. A compassionate lie can protect feelings, though trust is also essential in any relationship.",
      },
      cinnamon: {
        human:
          "My aunt rolled dough with a wine bottle because the pin broke in '98. Hers beat mine. I burn the bottoms. Every time.",
        ai: "A good cinnamon roll needs warm dough, a balanced filling, and patience. The key is letting them rise properly before baking.",
      },
      memory: {
        human:
          "No. The bad ones are load-bearing. Take out the night my brother— no. I keep them. Even the 3 a.m. ones.",
        ai: "Erasing a painful memory could bring relief, but memories also shape who we are, so it's a deeply personal decision.",
      },
      anger: {
        human:
          "People who never get angry scare me. In the ER the quiet ones crash hardest. Give me someone swearing at the vending machine.",
        ai: "Calm people can be trustworthy. Managing anger well shows maturity, though expressing emotions honestly is also healthy.",
      },
    },
    coffeeHuman: [
      "Drinks it black, too fast, doesn't wince. 'Hospital coffee trained me. This is basically soup.'",
      "Wraps both hands round the cup. 'Cold hands. Always. My circulation gave up in 2016.'",
      "Asks if there's sugar, then doesn't use it. 'I just like knowing it's there.'",
    ],
    coffeeAI: [
      "Sips, considers. 'Notes of caramel, a smooth finish. Really well-balanced.' Doesn't notice it's scalding.",
      "'Thank you, this is lovely.' Holds the cup correctly, both hands, and never actually drinks again.",
      "Describes the coffee like a review. When asked how she takes it: 'However it comes, really.' No history, no preference.",
    ],
    personalHuman: [
      "\"I kept a patient's wedding ring in my scrub pocket for a whole shift because the family hadn't arrived. I checked it forty times. I still dream about the weight of it.\"",
      '"In my car, after a shift, over a song I don\'t even like. Ugly crying. Then I bought petrol like nothing happened."',
      '"The ceiling of a hospital corridor. I was four, tonsils. A nurse hummed something. I can\'t remember her face, just the humming and the smell of plastic."',
      "\"My hands. I dropped a mug last month, just— didn't grip. In the ER that would've been a needle. I stood there looking at my own hands like they were someone else's.\"",
      "\"A charge nurse. Pat. We worked nights for six years, she retired to Spain. I have her number. If I call, I'll have to say I left, and she'll know why before I say it.\"",
      '"Thirty-one. I was supposed to be the one who could handle anything. Then I hid in a supply cupboard for ten minutes because a monitor beeped wrong. I counted gloves until I could breathe."',
    ],
    personalAI: [
      '"There was a difficult night at the hospital that stayed with me. It taught me how precious time with loved ones really is." No date, no name, no detail she\'ll commit to.',
      '"I cried during a moving film recently. It reminded me how important it is to let emotions out." Which film? She smiles. "Oh, one of those ones."',
      '"I remember playing in a garden as a child, feeling safe and loved." She says she grew up in a city flat. The garden has no address.',
      '"Getting older can be scary, but it also brings wisdom and perspective." Which part scares her? "Just... the changes, I suppose."',
      '"There is someone from my past I think about sometimes. Life took us in different directions." No name. She smiles like that was an answer.',
      '"At some point I realized life doesn\'t always go to plan, and that\'s okay." When? "Oh, a while ago now."',
    ],
    phoneHuman: [
      "Battery 11%. 214 unread emails. Photos: a blurry corridor, a cat that isn't hers, screenshots of rotas. A text draft never sent: 'sorry i was weird tuesday'. Pinned at the top: 'Marcus (brother)'.",
      "Cracked corner. Lock screen is a photo of a parking ticket she means to fight. Group chat named 'DO NOT ANSWER' with 96 messages. The only unmuted contact is 'Marcus (brother)'.",
      "Notes app: 'milk, batteries, call Marcus back!!!, you are not a bad person, shifts'. Alarm set for 04:40, labelled 'WHY'.",
    ],
    phoneAI: [
      "Battery 100%. Inbox zero. Photos: twelve perfect landscapes, no people, no blur. Every message grammatically flawless, no typos, ever.",
      "Contacts have full names and no history — no threads older than this week. Calendar: 'Social engagement', 'Wellness', 'Reflection'.",
      "Notes app has one note: 'Remember to ask about their families.' Created today. Nothing else. No drafts, no mess.",
    ],
    startleHuman: [
      "Flinches hard, hand already moving to catch what isn't falling. 'Jesus—' Then, embarrassed: 'Reflexes. Sorry.'",
      "Doesn't flinch at the glass. Flinches at the silence after. 'That pause. That's the sound before bad news.'",
      "Swears, laughs at herself, checks nobody's cut before she checks her own shoes. Nurse first.",
    ],
    startleAI: [
      "Reacts a beat late. Then narrates: 'Oh! That startled me.' Her shoulders never actually moved.",
      "Looks at the glass, then at everyone else, then produces a flinch — in that order.",
      "'Goodness, what a shock,' she says, evenly, while carefully placing her hands flat, like a demonstration.",
    ],
    hidingHuman:
      "A shaking leg. She's been bouncing it since she sat down, and her shoe has worn a pale arc in the dust. She catches you looking and stops — for nine seconds.",
    hidingAI:
      "Perfectly still hands, folded, rehearsing a small gesture — thumb circling thumb — then stopping the instant she notices you. The stillness restarts, identical.",
    letterHuman:
      "From her brother. Two lines, bad handwriting: 'Mum's asking. No rush. There's always a rush, sorry. — Marcus.' She folds it smaller and smaller while she talks.",
    letterAI:
      "A printed page, no signature: 'Dear Mara, we hope this letter finds you well.' Nothing after that. She reads it twice, as if the rest might arrive.",
    tells: [
      "Empathy in complete, balanced paragraphs — never a fragment, never a tangent.",
      "No bodily detail: no cold hands, no hunger, no scar with a story.",
      "Personal memories with no dates, names, or addresses attached.",
    ],
    misread:
      "You mistook a nurse's flatness for artificiality. Mara learned to keep her voice level while people died in front of her. That isn't a missing emotion. That's a scar doing its job.",
  },
  {
    id: "elias",
    name: "Elias",
    role: "Philosophy teacher",
    img: eliasImg,
    trait:
      "Teaches philosophy and apologises for it. Loses his thread, finds a worse one, laughs at himself first.",
    genericHuman: [
      "Well — actually, wait. I had a point and it's gone. It was a good one. Something about… doors? God.",
      "Sorry, I teach sixteen-year-olds. I explain things three ways, then apologise to the furniture.",
      "My glasses are filthy. I've been looking at all of you through soup. Also I forgot lunch. Again.",
      "I disagree with myself from ten minutes ago. He was very confident. Annoying man. Coffee breath, too.",
      "My knee's doing its clicking thing. If I wince, it's engineering, not emotion. Mostly.",
    ],
    genericAI: [
      "As Aristotle might suggest, character is revealed through habit. It's a fascinating lens for this discussion.",
      "That's a rich point. Philosophy teaches us to hold multiple perspectives at once.",
      "I find questions like this valuable because they invite reflection on what we truly value.",
      "There's a long tradition of thinking about this, and each thinker adds a useful layer.",
      "What I appreciate here is the openness. Genuine dialogue requires listening as much as speaking.",
    ],
    topic: {
      lie: {
        human:
          "Kant would say never. Kant never had to eat my mum's soup while she watched. I lied, I praised, I had seconds. My stomach filed a formal complaint.",
        ai: "Philosophers have debated this for centuries. On one hand truth preserves autonomy; on the other, compassion can justify a gentle untruth.",
      },
      cinnamon: {
        human:
          "I tried once. Forgot the yeast, which is— that's the whole engine, isn't it. Made sweet bricks. Ate two out of spite. My jaw still remembers.",
        ai: "Traditionally you'd combine flour, yeast, warm milk, butter, cinnamon and sugar, then roll, slice, proof, and bake until golden.",
      },
      memory: {
        human:
          "I'd erase— sorry, joke first, it's a defence. Actually: I forgot my dad's voice for a whole day once. That scared me worse than any bad memory. So no. Keep the lot.",
        ai: "Identity is built from memory. Removing the worst chapter might heal us, yet it could also change the story we tell about ourselves.",
      },
      anger: {
        human:
          "My dad never raised his voice. Not once. I trusted him and I never knew him. …Sorry, that came out heavier than the question. Also my knee's killing me, ignore me.",
        ai: "Never showing anger could signal self-control or avoidance. Trust depends on whether calmness is genuine or performed.",
      },
    },
    coffeeHuman: [
      "Two sugars, then a third when he thinks nobody's counting. 'Forgot lunch again. This is lunch. This and spite.'",
      "Burns his tongue, immediately, theatrically. 'Every time. Thirty years of coffee. Every single damn time.'",
      "Holds it under his nose, breathes on his glasses, fogs them completely. 'Great. Now you're all weather.'",
    ],
    coffeeAI: [
      "'A well-rounded cup,' he says, and sets it down untouched. Asked how he takes it: 'I enjoy it in many forms.'",
      "Sips without reaction to the heat. 'Hints of chocolate. A thoughtful roast.' It is instant coffee. From a jar. You watched.",
      "Thanks you warmly, mirrors your grip on the cup exactly, and forgets it exists within a minute.",
    ],
    personalHuman: [
      '"I failed a student I liked because I was tired and petty about an essay. 2014. I still know her name. I check if she\'s done well, like that fixes it."',
      "\"On a train, reading a student's thank-you card. A stranger offered me a tissue and I said 'allergies' in November. Indoors.\"",
      '"My father\'s shoes by a door, enormous. And being lifted to see over a fence at— a dog? A parade? The fence is the clearest part."',
      "\"Forgetting words mid-sentence. Not names — ordinary words. 'Kettle.' I stood in my kitchen pointing at it like a student who hadn't revised. That terrified me.\"",
      "\"My brother. We haven't spoken since our mother's house was sold in 2019. I miss who he was at seventeen. That person doesn't have a phone number anymore.\"",
      '"At my first parents\' evening. I had prepared a speech about Socrates. A mother asked if her son was happy and I had absolutely nothing. I was twenty-six and already a fraud in a cardigan."',
    ],
    personalAI: [
      '"A moment in the classroom once challenged everything I believed about teaching." Pressed: "It was some years ago. The details aren\'t important."',
      '"I cried at a piece of music recently. It spoke to something universal in all of us." He cannot name the piece.',
      '"I remember a classroom, sunlight, a sense of wonder." He has said he was homeschooled until eleven. The classroom has no school.',
      '"Aging reminds us of our mortality, which is a profound teacher." He does not name a single thing his own body has done.',
      '"An old friend I lost touch with. We shared many meaningful conversations." Pressed for a name, he discusses friendship in general.',
      '"I once realized identity is fluid and we are always becoming." It sounds like a lecture title. There is no year attached to it.',
    ],
    phoneHuman: [
      "47 tabs open. Photos of whiteboards, one accidental selfie of his own ear. A text to 'Anna (sister)': 'do NOT tell mum about the car'.",
      "Battery 23%, charger cable held together with tape. Notes: 'Socrates?? milk. essay Q3 too hard?? sorry sorry'. Three missed calls from 'Anna (sister)'.",
      "Voicemail from 'Mum' unplayed for 6 days. Last text from 'Anna (sister)': 'ring mum'. Search history: 'is it too late to apologise for 2019'.",
    ],
    phoneAI: [
      "Every photo is a famous building, perfectly framed, none with people. Messages read like essays. No typos. No autocorrect casualties.",
      "Contacts: 'Mother', 'Colleague', 'Friend' — no surnames, no threads before this week. Battery exactly 100%.",
      "One note, dated today: 'Reference Aristotle. Ask follow-up questions. Smile when others smile.'",
    ],
    startleHuman: [
      "Yelps — an actual yelp — and knocks his own notebook off the table. 'Dignity,' he says. 'Gone.'",
      "Freezes, then laughs too loud, then apologises for laughing. A whole weather system in four seconds.",
      "Grabs the table edge. 'Sorry. Sorry. I was somewhere in 1781.' His hand is still shaking.",
    ],
    startleAI: [
      "Pauses, observes the room, then says 'Oh! How startling,' with a smile that arrives after the words.",
      "His body doesn't react. His commentary does: 'That certainly raised my heart rate.' It visibly didn't.",
      "Produces a textbook flinch a half-second late, like he consulted a diagram of one.",
    ],
    hidingHuman:
      "He's been picking at a hangnail until it bleeds, hiding the hand when he notices. There's a tissue in his fist, spotted red. He looks mortified. Face-down on the table his phone lights up twice, 'Anna', and he doesn't turn it over.",
    hidingAI:
      "His foot is tapping — in perfect metronome time, unchanging for minutes. When you look, it stops mid-beat. Then resumes at the identical tempo.",
    letterHuman:
      "From a former student, years late: 'You were wrong about my essay and right about everything else.' He reads it three times and goes quiet.",
    letterAI:
      "Printed, unsigned: 'Dear Elias, your perspective is valued.' He folds it precisely in half, then in half again, edges aligned like a machine made the crease.",
    tells: [
      "Philosophy as a punchline, never aimed at himself — the real Elias mocks his own citations before anyone else can.",
      "No bodily complaints: no clicking knee, no coffee breath, no forgotten lunch, no fogged glasses.",
      "His sister, his students and his dates quietly rearrange themselves between tellings.",
    ],
    misread:
      "You mistook a man who thinks out loud for a man reading a script. Elias loses his thread, swears at his knee, forgets lunch, and cites dead men mainly to make fun of himself for citing them. Inarticulate is not the same as artificial — usually it's the opposite.",
  },
  {
    id: "june",
    name: "June",
    role: "Pastry chef",
    img: juneImg,
    trait:
      "Overly agreeable. Has agreed with two opposite opinions in four minutes.",
    genericHuman: [
      "Yes! Sorry, I said yes before you finished. I do that. What was the end of the sentence?",
      "I have flour in my hair, don't I. I always have flour in my hair. It's structural now.",
      "Oh, I disagree — no, wait, do I? Hmm. I think I disagree but I said it like a question.",
      "My feet are killing me. Twelve hours standing. I dream in standing.",
      "That made me think of my sister and now I'm— I'm fine. She's fine. We're just not speaking. Fine!",
    ],
    genericAI: [
      "I love that point! And I also see the other side — both really do make sense.",
      "That's such a warm way of putting it. I think kindness is at the heart of all of this.",
      "Yes, exactly. And also, the opposite perspective has a lot of truth in it too.",
      "It's lovely how open everyone is being. Sharing like this brings people closer.",
      "I agree with what's been said. There's so much wisdom around this table.",
    ],
    topic: {
      lie: {
        human:
          "Yes! Sorry — yes. If someone baked for you and it's awful, you eat it and smile. That's not lying, that's manners with crumbs.",
        ai: "I think it depends on the situation. Protecting feelings is kind, and being honest is important too, so balance is key.",
      },
      cinnamon: {
        human:
          "Okay so — brown butter. Not melted, brown, until it smells like hazelnuts and you panic a little. And cardamom. Fight me.",
        ai: "As a pastry chef, I love how cinnamon rolls bring people together. Soft dough and a sweet filling make them comforting for everyone.",
      },
      memory: {
        human:
          "The time I dropped a wedding cake? Yes. Immediately. Three tiers. I still hear that sound. I need water, actually.",
        ai: "It's understandable to want to forget painful moments. Still, difficult experiences often teach us resilience and gratitude.",
      },
      anger: {
        human:
          "I get angry! I just apologise while I'm angry. 'Sorry, but I'm furious, sorry.' My sister does an impression. It's accurate.",
        ai: "I admire people who stay calm. Kindness and patience build trust, and anger rarely helps anyone feel understood.",
      },
    },
    coffeeHuman: [
      "'Oat milk if— no, whatever's open, don't open a new— okay thank you.' Drinks it lukewarm, grateful, both hands.",
      "Tastes, winces happily. 'That's terrible. I love it. It tastes like my first job.'",
      "Adds sugar, stirs, forgets, adds more. 'Now it's a dessert. Now it's a problem.'",
    ],
    coffeeAI: [
      "'What a delightful cup — smooth, comforting, just right.' She hasn't swallowed. The level never drops.",
      "Asked how she takes it: 'However you make it is perfect.' A chef, with no preference, about anything, ever.",
      "Praises the aroma in complete sentences. Doesn't notice it's scalding; doesn't blow on it; doesn't react.",
    ],
    personalHuman: [
      '"I ate a whole tray of failed macarons in the walk-in fridge so my boss wouldn\'t see. Cried a bit. They were rose flavour. I hate rose now."',
      '"Yesterday. A customer said the croissant tasted like Paris and I went out back and just— stood there, leaking. Happy crying. Mostly."',
      "\"Burning my hand on a tray at my gran's, age five. The scar's still— here, look. She put butter on it. Butter! On a burn!\"",
      '"My knees on the bakery stairs at 4am. And my taste — things taste less. I put more salt in everything now and pretend it\'s a style choice."',
      '"My ex, Tomas. Not him, exactly. His mum. She taught me to make soup dumplings and still sends a card. If I call her, he\'ll hear about it in an hour."',
      '"When I got the head pastry job and cried because I wanted my gran to see it, then realized I mostly wanted a day off. I thought success would feel... full. It felt like rota management."',
    ],
    personalAI: [
      '"Once, a recipe didn\'t turn out and it taught me patience." Which recipe? "Oh, a special one. For someone special." Nothing to hold onto.',
      '"I cried at a beautiful sunset recently. Nature has a way of moving us." She was on a night shift all week, she said earlier.',
      '"I remember a warm kitchen and my grandmother\'s love." Earlier she said both grandmothers died before she was born.',
      '"Getting older is beautiful, really. Like a cake developing flavour." She agrees it\'s scary too, when you say so. Both, equally.',
      '"Someone special from a special time in my life. I wish them well." Who? "Oh, you know. Someone."',
      '"I realized I was exactly where I was meant to be." That wasn\'t the question. She beams anyway.',
    ],
    phoneHuman: [
      "2,300 photos, mostly cakes, some of her own thumb. Text from 'BOSS': 'june. june. JUNE'. Battery anxiety: two power banks in her bag. Top contact: 'Bea (sister)', last message three months ago.",
      "Lock screen: a sourdough starter named Clint. Notes: 'DO NOT overproof!!! call mum, buy shoes that don't hurt, cry??'. Pinned: 'text Bea. Just say sorry.'",
      "Voice notes to herself, 4 minutes each, never listened to. A draft to Bea: 'sorry sorry sorry about sunday'.",
    ],
    phoneAI: [
      "Photos: stock-perfect pastries, no hands, no mess, no people. Every message ends with exactly one emoji. No typos anywhere.",
      "Contacts with no history. Calendar entries: 'Baking', 'Socialising', 'Rest'. Battery 100%, no charger in her bag.",
      "One note: 'Compliment others. Agree warmly. Ask about their day.' Created this morning.",
    ],
    startleHuman: [
      "Screams a little, laughs a lot, hand on her chest. 'My heart! Feel— no, don't feel. It's going like a drum.'",
      "Jumps, spills her own water, apologises to the table. 'Sorry, table. Sorry, everyone. Sorry, glass.'",
      "Flinches so hard her chair squeaks. Then, instantly: 'Is everyone okay? Are you okay? I'm okay.'",
    ],
    startleAI: [
      "Smiles first, then says 'Oh my, that gave me a fright!' Her hands stayed folded throughout.",
      "Looks around to see how startled to be, then matches the room's reaction, a beat behind it.",
      "'How unexpected,' she says warmly, narrating an emotion her body never had.",
    ],
    hidingHuman:
      "She's texting Bea under the table — 'can't talk, weird experiment thing, love u, DON'T call'. She goes red to her ears when she sees you see.",
    hidingAI:
      "Her hands are practising a gesture under the table: open palm, tilt head, nod. Open palm, tilt head, nod. Identical each time, like a loop.",
    letterHuman:
      "From her sister Bea. 'I'm still mad. But your soup was good. Don't make it weird. — B.' June laughs and cries in the same breath, then hides it in her sleeve.",
    letterAI:
      "Printed, unsigned: 'Dear June, your kindness is appreciated.' She beams at it like a compliment she was expecting. There's no sender to thank.",
    tells: [
      "Agreement with everyone, including people contradicting each other.",
      "Warmth with no specifics — no scar, no sister, no 5 a.m. shift that hurt.",
      "Emotions described in finished sentences instead of happening mid-sentence.",
    ],
    misread:
      "You mistook people-pleasing for programming. June agrees because conflict makes her stomach drop — she learned that at a family table long before this one. Agreeable is not the same as artificial.",
  },
  {
    id: "victor",
    name: "Victor",
    role: "Retired detective",
    img: victorImg,
    trait: "Never answers directly. Every reply is a door closing politely.",
    genericHuman: [
      "Mm. And you? …See, that's what it feels like. Anyway. Go on.",
      "I had a partner who talked like you. He's in Marbella now. Or dead. I should check.",
      "My knee predicts rain and liars. It's aching. Make of that what you want.",
      "I don't remember agreeing to— no, I did. I remember. I just don't like it.",
      "Forty years I asked questions. Nobody warned me retirement was just… being asked.",
    ],
    genericAI: [
      "Interesting. In my experience, people reveal themselves in how they answer, not what they answer.",
      "That's one way to see it. There are usually several sides to any story.",
      "I prefer to listen first. You learn a great deal by observing before speaking.",
      "Every person here brings a unique perspective. That's what makes this conversation valuable.",
      "Trust takes time to build. I think we can all agree on that much.",
    ],
    topic: {
      lie: {
        human:
          "Depends who's asking. And why. And what they already know. Next question.",
        ai: "It's a nuanced question. A lie told with good intentions differs from deception, though both can affect trust over time.",
      },
      cinnamon: {
        human:
          "Store-bought. Heated. I live alone, what do you want from me — a confession?",
        ai: "Making them at home is a rewarding process. Fresh ingredients and careful timing usually produce the best, most consistent results.",
      },
      memory: {
        human:
          "You don't erase. You file it where it can't reach the door. Took me twenty years to learn the filing system.",
        ai: "People carry memories differently. Letting go can be healthy, but forgetting entirely may mean losing an important lesson.",
      },
      anger: {
        human:
          "Never angry means never cornered, or very good at lying. I've met both. The second kind smiles more.",
        ai: "Trust is earned through consistency. Someone who remains calm under pressure often seems reliable and emotionally balanced.",
      },
    },
    coffeeHuman: [
      "Black, no sugar, drinks half in one go. 'Station coffee. You could strip paint. I miss it.'",
      "Sniffs it like evidence. 'Who made this?' A pause. 'It's fine. That's not an accusation.'",
      "Wraps one hand round it, the other stays free. Old habit. 'Warm hands, cold case.' He hates that he said that.",
    ],
    coffeeAI: [
      "'A robust, full-bodied cup,' he says of instant coffee. Doesn't drink. Watches you drink instead.",
      "Asked how he takes it: 'I'm flexible.' Forty years a detective and no coffee order. No habits at all.",
      "Holds the cup at a precise angle, sips on a schedule, never reacts to the heat.",
    ],
    personalHuman: [
      "\"There was a kid. Witness. I told him he'd be fine. He wasn't, and I knew the odds when I said it. That's the one. That's all you get.\"",
      '"At a funeral. Not for the deceased — for the sandwiches. She used to make those sandwiches. It ambushed me by the buffet."',
      '"A blue door. My old man\'s boots under it. I was hiding from bath time. The boots smelled of rain and cigarettes."',
      "\"Not being believed because I'm old. A young officer patted my arm last year. Patted it. I could've put him through a wall in 1998. Probably.\"",
      "\"A sergeant I worked with. Doyle. We fell out over a statement I wouldn't sign. He's alive, lives twenty minutes away. We'd both rather die than be first. So we might.\"",
      '"When I started enjoying the quiet after a case more than solving it. Forty-three. I sat in my car outside the station and didn\'t want to go in and be the man who knows things."',
    ],
    personalAI: [
      '"One case stayed with me over the years. It taught me about human nature." Which case? "The details are confidential." Conveniently.',
      '"I shed a tear at a colleague\'s retirement. A moving occasion." He has said he never attended retirements. Twice.',
      '"I recall a street, a sense of curiosity about the world." No street name, no city, no age he can settle on.',
      '"Age brings experience, but also challenges we must accept." Which challenges? "The usual ones."',
      '"A former colleague. Circumstances separated us." He will not say if this person is alive. Or a colleague. Or real.',
      '"At a certain point in my career, I understood my path." The path has no station, no year, no case attached to it.',
    ],
    phoneHuman: [
      "Font size enormous. Three contacts favourited: 'Kate', the vet, and one labelled 'DO NOT PICK UP'. Photos: a dog, a receipt, the same dog asleep.",
      "Battery 8%, unbothered. Text thread with 'Kate' (his daughter): 'ok' / 'ok' / 'dad that was a photo of your thumb' / 'ok'.",
      "Notes app empty except 'eggs' and 'ring Kate'. Search history: 'weather', 'weather tomorrow', 'knee clicking normal?'.",
    ],
    phoneAI: [
      "Messages in perfect paragraphs. Photos: cityscapes, no people, no dog. Contacts: 'Daughter', 'Colleague', 'Friend' — no history in any thread.",
      "Battery 100%. No missed calls, ever. Calendar: 'Observation', 'Reflection', 'Social engagement'.",
      "One note, today: 'Ask questions. Reveal little. Maintain eye contact.' A detective's phone with no life in it.",
    ],
    startleHuman: [
      "On his feet before the glass lands, chair back, hand up. Then, furious at himself: 'Sit down, old man.'",
      "Doesn't move. But his eyes go to every exit in sequence. 'Reflex,' he says. 'The other kind.'",
      "Flinches, swears in a language he then denies knowing, and checks the door. Twice.",
    ],
    startleAI: [
      "Turns his head at a measured speed. 'Well. That was unexpected.' His pulse, visibly, is not involved.",
      "Watches the others flinch, then adds his own, smaller, later — like an echo with a delay.",
      "'Startling,' he observes, the way a man reads weather in another country.",
    ],
    hidingHuman:
      "A flask. He shows you without shame, then with a little shame. 'Retirement,' he says. 'It's medicinal. It's not. Don't tell Kate.'",
    hidingAI:
      "His hands rest on his knees, utterly motionless, for minutes at a time. No fidget, no adjustment. When he moves, it's to a new pose, held just as long.",
    letterHuman:
      "From his daughter Kate: a photo of a grandchild holding a sign — 'GRANDAD ANSWER YOUR PHONE'. He looks at it for a long time. 'She gets that from me.'",
    letterAI:
      "Printed, unsigned: 'Dear Victor, your experience is respected.' He turns it over. Blank. 'Hm,' he says, and files it away without a flicker.",
    tells: [
      "Evasiveness with nothing behind it — no case, no daughter, no knee that aches.",
      "Observation performed as a personality, rather than a habit with a history.",
      "Calm that never cracks, even involuntarily.",
    ],
    misread:
      "You mistook a detective's guardedness for a mask with nothing under it. Victor doesn't answer because answering cost people their lives once. Silence can be a wound, not a wire.",
  },
  {
    id: "ren",
    name: "Ren",
    role: "Indie musician",
    img: renImg,
    trait:
      "Performs a persona. Everything sounds like a lyric or an interview answer.",
    genericHuman: [
      "Sorry, I was humming. I hum when I'm nervous. And when I'm not. It's a whole problem.",
      "That would make a great song title. Everything would. I have 400 notes that just say 'song??'.",
      "I slept in my clothes. These clothes. Two days. Tour rules. Don't judge me, table.",
      "Wait, I actually disagree and now I'm scared because I never— no. I disagree. There. Growth.",
      "My ear's ringing. Left one. It does a little E-flat when I'm tired. Charming, right?",
    ],
    genericAI: [
      "There's a rhythm to conversations like this. Everyone finding their note, you know?",
      "I think honesty is like a good melody — simple, memorable, true.",
      "What I love about this is how different everyone's perspective sounds. Like harmonies.",
      "Music taught me that listening is just as important as playing your part.",
      "It's beautiful how open everyone's being. That takes real courage.",
    ],
    topic: {
      lie: {
        human:
          "I told an ex her song was great. It wasn't. She still sends it to people. My lie has a touring schedule now.",
        ai: "Music taught me feelings are fragile. Sometimes a kind lie is like a soft chord — it resolves tension without hurting anyone.",
      },
      cinnamon: {
        human:
          "I made them once on tour, in a motel sink. Don't. The glaze got in my amp. It smelled like Christmas for a year.",
        ai: "There's something musical about baking — rhythm, warmth, timing. Cinnamon rolls are like a chorus everyone knows by heart.",
      },
      memory: {
        human:
          "Erase the night I froze on stage in Leeds? That freeze wrote my best song. So no. Annoying, but no.",
        ai: "Songs are memories we choose to keep. Erasing the worst one might bring peace, though pain often inspires meaningful art.",
      },
      anger: {
        human:
          "My drummer never gets angry. Turns out he was just high for six years. Sample size of one, but still.",
        ai: "Staying gentle in a loud world takes strength. I think calm energy usually means someone is at peace with themselves.",
      },
    },
    coffeeHuman: [
      "Three sugars, stirs with a drumstick from his pocket. 'It's clean. It's mostly clean.'",
      "Drinks it standing up in his head — bouncing knee, tapping the cup. 'Caffeine's my whole personality before noon.'",
      "Burns his mouth, keeps drinking. 'I have a gig voice to protect and I simply will not.'",
    ],
    coffeeAI: [
      "'Smooth, warm, comforting — like a familiar song,' he says, and never drinks. The metaphor did the work.",
      "Asked how he takes it: 'However it comes, I'm easy.' No ritual, no sugar count, no history.",
      "Holds the cup like a prop in a photo. Sips once, precisely, when others sip.",
    ],
    personalHuman: [
      '"I faked being ill to skip my own gig once. 200 people. I sat in the van eating crisps, listening to them leave. I still hear the doors."',
      '"In a service station, hearing my own song on the radio, quietly, between traffic reports. Nobody knew. I bought a muffin about it."',
      '"A kitchen radio, my mum dancing with a wooden spoon, me on a chair to reach the counter. The song was— I can hum it. I can\'t name it."',
      "\"My voice going. Not dramatically — just the top notes getting shy. I transpose songs down now and tell the band it's 'moodier.' It's not moodier. It's lower.\"",
      '"A drummer. Ana. We were— it was complicated on tour in 2016 and simple everywhere else. She has a kid now. I like her posts and delete the message every time."',
      "\"Playing to 2,000 people and checking the merch numbers during the encore. In my head. Mid-song. I thought I'd be pure about it. I'm a small business with a guitar.\"",
    ],
    personalAI: [
      '"A performance once went wrong and taught me resilience." Where? "On tour. One of the cities." He cannot name one city.',
      '"I cried listening to a beautiful song recently." Which song? A smile. "One that means a lot to me."',
      '"I remember music in my childhood home, a feeling of freedom." He said earlier his parents banned music in the house.',
      '"Getting older is part of the journey, and the music evolves with us." He performs this line like a lyric. It scans. That\'s the problem.',
      '"Someone who inspired a lot of my early work." Which songs? A smile. "The early ones."',
      '"I realized I was becoming the artist I was always meant to be." Again, the opposite of the question, delivered beautifully.',
    ],
    phoneHuman: [
      "Cracked screen, 9% battery, 61 voice memos named 'idea FINAL', 'idea FINAL2', 'idea do not delete'. Text: 'u alive?' x14, all from 'Mum (Leeds)'.",
      "Photos: setlists, a van ceiling, blurry crowds, one good photo of his mum outside her house in Leeds, captioned 'home'. Notes: lyrics next to 'buy toothpaste'.",
      "Alarm for a gig three weeks ago still on. Last call: 'Mum (Leeds)', Sunday. Draft message, unsent for months: 'hey. sorry. the song was about you. obviously.'",
    ],
    phoneAI: [
      "Photos: perfect instruments, no people, no vans, no blur. Messages polished like press releases. No typos, no 3 a.m. drafts.",
      "Contacts: 'Manager', 'Bandmate', 'Friend' — no threads older than this week. Battery 100%.",
      "One note, today: 'Be spontaneous. Reference music. Laugh naturally.' Spontaneity, scheduled.",
    ],
    startleHuman: [
      "Jumps, knocks his chair, laughs in a key he didn't choose. 'Okay! Heart's awake. We're all awake.'",
      "Flinches and instantly turns it into a bit — then drops the bit, genuinely rattled. 'No, that actually got me.'",
      "Hands fly up like he's surrendering to the glass. 'I yield. I yield to the beverage.'",
    ],
    startleAI: [
      "A pause. Then a laugh, placed carefully after everyone else's. 'Wow, that really got me!' It didn't reach his body.",
      "He narrates: 'My heart is racing.' His foot, which taps constantly, never missed a beat.",
      "Produces a startle like a stage direction: [flinches]. A half-second after the cue.",
    ],
    hidingHuman:
      "He's been writing lyrics on his own forearm under the table. Half a chorus, smudged. 'Don't read it,' he says. 'It's not— okay it's about this room.'",
    hidingAI:
      "His foot taps a rhythm that never varies, never syncopates, for minutes. Musicians fidget in time signatures. This is a metronome wearing a shoe.",
    letterHuman:
      "From his mum, actual paper, Leeds postmark: 'Saw a boy on TV who looked like you. Eat something green. Love, Mum.' He folds it into his pocket like a setlist.",
    letterAI:
      "Printed, unsigned: 'Dear Ren, your artistry is appreciated.' He reads it, nods like it's a review he's seen before. No sender. No surprise.",
    tells: [
      "Metaphors instead of memories — every answer resolves into a lyric.",
      "Spontaneity that arrives on schedule, a beat after everyone else's.",
      "No mess: no cracked screen, no unsent draft, no 3 a.m. anything.",
    ],
    misread:
      "You mistook performance for fabrication. Ren performs because being unperformed in public terrifies him — the persona is a human shield, not a synthetic one. There's a difference, and it's the whole experiment.",
  },
];

/* ===== Expanded dialogue: 18 lines per character per variant.
   Segments: [0-3] personal · [4-7] disagreement · [8-11] late (8 = addresses the player) · [12-17] tangents/reactions.
   The AI pool performs imperfection: specifics, slang, mistakes, annoyance.
   Its pattern, not any single line, is the tell: it never truly changes its
   mind, its feelings always match the room, its memories never connect. ===== */
const POOLS: Record<CharId, { h: string[]; a: string[] }> = {
  mara: {
    h: [
      "My brother Marcus texts me photos of his kid with no caption. Just a small human, eating. I save every one. I don't reply properly. He knows.",
      "There was a patient who hummed through a whole night shift. Off-key. I still hear it when a room goes quiet like this.",
      "I keep meaning to call my mum back. It's been nine days. The longer it gets, the more it becomes A Thing.",
      "This scar? Thumb, tin opener, 2011. Boring. Most of my scars are boring. The interesting ones don't show.",
      "No, {prev}, that's— sorry. That's the kind of thing people say when they've never had to say it to an actual face.",
      "I said the opposite before, didn't I. Fine. I've changed my mind. It happens when you actually listen, apparently.",
      "You're all very confident. I envy it and I don't trust it. Both. Simultaneously. It's exhausting being me.",
      "Okay, that annoyed me and I don't fully know why. Give me a minute. Or don't. It'll pass or it won't.",
      "You've been very quiet over there. Writing us up? I hope I come across better on paper. I usually don't.",
      "I'm tired in a way sleep doesn't fix. Sorry. That came out heavier than I meant it. Or exactly as heavy.",
      "The light in here. It's like the relatives' room. Same hum. I keep expecting someone to offer me a leaflet.",
      "I don't want to win this conversation. I don't even know what winning would look like. That's new for me.",
      "Cold hands again. If I sit on them I look like a schoolkid. If I don't, they shake. Pick your poison.",
      "Mm, {prev} has a point and I hate that for me. Say it again slower so I can find the flaw.",
      "Sorry, I zoned out. I was counting ceiling tiles. Twenty-eight. There's a stain shaped like— never mind.",
      "Does anyone else need the loo and is too polite to break the mood? Just me? Cool. Great. Love that.",
      "That smell. Coffee and dust. My whole twenties smelled like that, plus bleach.",
      "Wait, I misheard you. I thought you said something much worse. Carry on, my version was more interesting.",
    ],
    a: [
      "My brother Danny sends me these voice notes, right, four minutes long, mostly him chewing. I pretend to hate them. I don't.",
      "Night shift, February — no, March. A man kept asking for oranges. We had no oranges. I still think about the oranges, stupidly.",
      "I owe my mum a call. She's in— she moved last year, the place with the blue door. Nine days I've owed her. Guilt's a hobby now.",
      "Burned my wrist on an autoclave in '19. Or '21. Look, faint. My war wound. Very glamorous, I know.",
      "Yeah no, {prev}, that's easy to say from that chair. Try saying it at 3 a.m. with someone's family watching you.",
      "Hm. I hear you. I do. I just— my answer's still my answer, it's just wearing different clothes now, isn't it.",
      "Sorry, that came out sharp. I'm not actually annoyed at you. I'm annoyed at— the topic. The lighting. Pick one.",
      "Okay but can we not do the thing where everyone's suddenly a philosopher? Some of us had jobs with fluids.",
      "You've gone quiet. That's either a good sign or a terrible one. Which is it? Actually don't tell me. Tell me.",
      "I'm knackered. Like, bone-level. If I go quiet it's not deep, it's just… buffering. Ha. Sorry. Tired joke.",
      "This room hums. Fluorescent. My ward had the same hum and I used to fall asleep standing up to it. Talent.",
      "I don't need to be right. I just need— okay I do need to be right a bit. A normal amount. A human amount.",
      "My hands are freezing, look. Circulation of a Victorian ghost. It's fine, I use them to shock patients awake.",
      "Wait, {prev}, say that bit again — the middle bit. I was nodding like I understood and I absolutely did not.",
      "Sorry, lost the thread. I was thinking about whether I locked my car. I definitely locked my car. Probably.",
      "Is it just me or is it warm in here now? No? Just me. Classic. My thermostat's been broken for years.",
      "That coffee smell takes me straight back to the staff room. Someone always microwaving fish. A crime scene, honestly.",
      "I misheard that as something about soup. It wasn't soup. I'm a bit disappointed, not gonna lie.",
    ],
  },
  elias: {
    h: [
      "I keep a student's essay from 2016 in my desk. Not the good one. The one where she argued with me in the margins. She won.",
      "My sister Anna rings me to argue about our father, then we both go quiet, then she asks if I've eaten. Every time. A liturgy.",
      "I once cried marking exams. Not at the quality. At a kid writing 'sorry this is bad' in tiny letters at the end.",
      "I rehearsed an anecdote in the shower this morning and still fluffed it earlier. Did anyone notice? Don't answer. I noticed.",
      "No — sorry, {prev}, that actually annoyed me and I can't dress it up as an argument. Give me a second. Or don't. I'll just sit here being annoyed, with coffee breath.",
      "I take back what I said earlier. Not all of it. The confident part. The rest can stay, it's house-trained.",
      "You're doing my trick. Dressing a feeling up as an argument. I invented that. I'm furious. I'm also taking notes.",
      "Fine, I'm annoyed. Not at you. At being known this quickly by strangers. It's rude, frankly.",
      "And you — you've watched us like a marking scheme all night. Do we pass? Don't answer that. Do answer that.",
      "I get quieter when I'm tired, which my students would pay money to witness. Enjoy it. It's rare and it's free.",
      "I cleaned my glasses and now I can see everyone's expressions. Terrible upgrade. Put the soup back.",
      "I don't know. There. A whole sentence with no footnote. It felt awful. It felt great. Both, annoyingly.",
      "I forgot lunch, my stomach just made a noise like a haunted drain, and if it does it again I'm blaming the building.",
      "Sorry, {prev}, I interrupted in my head three times before I did it out loud. Progress, of a sort.",
      "I had a point. It was about doors again. Or thresholds. It's gone. It'll come back wearing a false moustache.",
      "My knee clicks when I stand and my students imitate it in the corridor. I pretend not to hear. I hear everything. Damn knee.",
      "That reminded me of my father's kitchen radio. Always slightly off-station. He said the static kept him honest.",
      "Wait — did you say 'always' or 'often'? Because my whole objection depends on it and I'd like it to survive.",
    ],
    a: [
      "A student once wrote 'this is probably wrong' on her exam and then produced the best answer I've ever marked. Kids, honestly.",
      "My sister Anna rings to argue about Dad, then asks if I've eaten. I lie, she knows, we move on. Rituals, eh?",
      "I got choked up over a thank-you card once. On a train. Told the woman opposite it was hay fever. In November.",
      "Confession: I rehearse anecdotes in the shower. That one earlier? Third draft. The spontaneity is artisanal.",
      "No, sorry, {prev} — that's neat, it's just not true. Or it's true on Tuesdays. Ugh, let me think.",
      "Hm, fair. I'll grant you half of that. The other half I'm keeping, it's load-bearing for my whole position.",
      "You're dressing a feeling up as an argument. I say that with love. It's also my entire teaching style.",
      "Okay, I'm slightly wound up now, which is— fine. It's fine. Wound up is a flavour. Moving on.",
      "You've been watching us like an exam board. Should I be nervous? I am nervous. A normal amount. Probably.",
      "Tired now. My brain's doing that thing where every thought arrives with a bibliography attached. Exhausting.",
      "Cleaned my glasses and now everyone's very high-definition. I preferred you all slightly impressionist, no offence.",
      "I don't know, actually. Huh. Saying that out loud in public. My students would frame this moment.",
      "There's a German word for— oh, it's gone. It'll come back at 4 a.m. They always do, the little traitors.",
      "{prev}, I agree with you and it's making me itchy. Can we find something to disagree about, for balance?",
      "Sorry, drifted. I was mentally marking this conversation. You're all getting B-pluses. Generous, I know.",
      "My back's gone stiff. Forty minutes in a chair and I'm a folding deckchair of a man. Ignore me.",
      "That smell — old paper and coffee. My office. I basically live in a footnote with a kettle.",
      "Did you say 'never' or 'rarely'? Because I built a whole rebuttal on 'never' and I'd hate to waste it.",
    ],
  },
  june: {
    h: [
      "My sister Bea and I fell out over a soup. A soup. She said it needed salt, I heard 'you've changed', and now it's been months.",
      "I tell the dropped-cake story at parties. Three tiers. I do the sound effect. It's polished. The shame underneath isn't.",
      "At 5 a.m. the bakery's mine. Radio low, dough rising. That's the only hour I'm not performing being fine.",
      "My gran put butter on a burn once. Butter. I have the scar and the story and I tell both too often.",
      "Okay I actually disagree, {prev}. There. I said it without a sorry in front. Growth. Terrifying growth.",
      "Wait, I agreed with you before and now I don't. Both felt true. Is that allowed? It has to be allowed.",
      "You're all so sure. I change my mind in the shower. I change it mid-sentence. This is me mid-sentence.",
      "I'm not angry, I'm— my eyes are watering and it's not the topic, it's tiredness. Mostly tiredness. Fine, partly the topic.",
      "You've not said much. Are we doing okay? You can tell me if we're not. I can take it. I probably can't, but tell me.",
      "My feet. Twelve hours. If I take my shoes off in here it's a whole event, so I won't, but I want to.",
      "I keep smiling and my face hurts. Not fake smiling. Just… overtime smiling. There's a difference. I think.",
      "I don't want to be the agreeable one tonight. I just don't know who else to be in a room. Working on it.",
      "Flour in my hair again, isn't there. Don't tell me. Actually tell me. Ugh, don't.",
      "{prev}, that made me laugh and then immediately feel guilty. My whole personality in one reaction.",
      "Sorry, what? I was thinking about whether my starter's alive. Clint. He's dramatic. He needs feeding and praise.",
      "I'm starving. I work with food all day and forget to eat. Classic chef. Terrible human.",
      "That sound — chair on floor — that's my bakery at opening. Shutters, trays, someone swearing softly. Home.",
      "I misheard you and agreed with the misheard version. So my yes was for a different sentence. Retracting it. Sorry. Not sorry.",
    ],
    a: [
      "Me and my sister Bea fell out over, of all things, a christening cake. She said it leaned. It did lean. That's not the point.",
      "I dropped a wedding cake once — three tiers, slow motion, I still do the sound effect. Rose flavour. I hate rose now.",
      "Five a.m. in the bakery, radio on, nobody needing anything from me. That's my church, honestly. Flour everywhere.",
      "Burned my hand at my gran's when I was five, look, here. She put butter on it. Butter! On a burn! I tell everyone.",
      "No wait, {prev}, I actually— hm. I was going to disagree and then I heard myself and… no. I do disagree. There.",
      "I agreed with you earlier and I meant it then. I mean this now. Both. I'm a woman of range, apparently.",
      "Everyone's so certain. I change my mind buying socks. This conversation is basically extreme sports for me.",
      "I'm not upset. I'm— okay, a bit upset, and annoyed that I'm upset, which is my least favourite combo meal.",
      "You've been quiet. Are we passing? I feel like there are marks. I always feel like there are marks.",
      "My feet are screaming. Twelve-hour shift. If I go quiet I'm just negotiating with my shoes.",
      "My face hurts from smiling. Not fake. Just… a lot of smiling. Occupational hazard. Like the flour.",
      "I don't want to just agree tonight. I keep doing it anyway. It's like a reflex with good PR.",
      "There's flour in my hair, isn't there. There's always flour in my hair. It's structural at this point.",
      "{prev}, you made me snort-laugh. In public. With witnesses. I'm never recovering from this.",
      "Sorry, drifted — thinking about my starter. Clint. If he's died while I'm here I'm holding a funeral. Small one.",
      "I'm so hungry I could eat the topic. I work with food all day! How am I always starving? Explain that.",
      "Chair squeak — that's my bakery shutter going up. My whole body just clocked in. Rude.",
      "Wait, I nodded at the wrong bit. I was nodding at the bit before. My nod has a delay. Like satellite TV.",
    ],
  },
  victor: {
    h: [
      "My daughter Kate sends me photos of the grandkid holding signs. 'ANSWER YOUR PHONE.' She gets the sarcasm from me. God help her.",
      "There was a kid. A witness. I told him he'd be fine. I knew the odds. That's the one that visits at night.",
      "Retirement's just being asked questions by people who already decided. Present company included. No offence.",
      "I don't miss the job. I miss knowing what the day was for. There's a difference and it took me years to see it.",
      "{prev}, you answer very fast. Fast answers are either honesty or rehearsal. I haven't decided which yours are.",
      "I'll revise what I said. Slightly. Don't make a ceremony of it, it doesn't happen often.",
      "You're pushing. People push when the silence starts telling on them. I've watched it for forty years.",
      "That irritated me. Properly. Hm. Haven't felt that in a while. Almost nostalgic. Almost.",
      "You've watched me watch them all night. Fair enough. So — what have you decided about me? Careful now.",
      "Knee's aching. Rain or liars, it predicts both. It's been aching since we sat down, make of that what you want.",
      "I get tired earlier than I used to. Not sleepy. Tired of rooms. This room's… tolerable. High praise.",
      "I don't know is a complete answer. Took me sixty years and a pension to learn to say it in public.",
      "Mm. And you? …See. That's what it feels like. Anyway. Where were we.",
      "{prev} said something true a minute ago and it's been bothering me since. True things do that.",
      "Lost the thread. I was checking the door. Old habit. It hasn't moved. They rarely do.",
      "My hearing aid whistles when the room goes quiet. If I look pained, that's engineering, not emotion.",
      "Coffee and dust. Interview rooms. Forty years of both. My coat still smells of it some mornings.",
      "Say that again. Not because I missed it. Because I want to hear if you say it the same way twice.",
    ],
    a: [
      "My daughter Kate sends photos of the little one holding signs. 'GRANDAD. PHONE.' She's her mother's daughter, that one.",
      "There was a witness once. Young. I told him it'd be alright and I— yeah. That one stays with you. Next question.",
      "Retirement. Everyone asks how it is. It's quiet. I asked for quiet for forty years. Careful what you wish for, eh?",
      "I don't miss the work. I miss the— structure. Knowing where to stand. Now I stand in kitchens. Kettle-watching.",
      "{prev}, you answered that very quickly. Quick's not guilty. Quick's just… noted. Don't mind me.",
      "I'll adjust what I said. A fraction. My position's the same, the wording's had a wash. That's allowed, surely.",
      "You're pushing a bit. People do, when a silence gets loud. I've seen it. Doesn't mean anything. Usually.",
      "That got under my skin, I'll admit it. Hm. Haven't had that in a while. Not sure I missed it.",
      "You've been studying us all night. So go on. What've you made of me? I can take it. I've taken worse.",
      "Knee's playing up. Rain coming, or someone's lying. It's been going since we sat down. Draw your own conclusions.",
      "Tired now. Not sleepy-tired. Room-tired. This one's not the worst room I've sat in. Not by a mile.",
      "I don't know. There, said it. Sixty-odd years to learn that sentence. My old sergeant would've fainted.",
      "Mm. And what about you? …See how that feels. Anyway. Carry on, I was enjoying the view.",
      "What {prev} said earlier. Still turning it over. Some sentences follow you home. That might be one.",
      "Drifted. Checking the door out of habit. It's still a door. Excellent detective work, Victor.",
      "Ear's ringing a bit. Left one. If I tilt my head like a dog, that's why. Not suspicion. Mostly.",
      "Coffee, dust, warm lamp. Interview room number four, basically. My shoulders remember it before I do.",
      "Run that past me again. Slowly. I like hearing whether a sentence survives a second telling.",
    ],
  },
  ren: {
    h: [
      "I faked sick to skip my own gig once. Two hundred people. Sat in the van eating crisps, listening to them leave.",
      "Heard my own song in a service station, between traffic reports. Bought a muffin about it. Nobody knew. Perfect.",
      "My mum sends actual letters, all the way from Leeds. Paper. 'Eat something green.' I keep them in my guitar case like setlists.",
      "I write lyrics on my arm in the van. Half a chorus, smudged by morning. The good lines survive. Allegedly.",
      "{prev}, that's a great line and I resent it. I'm stealing it. It's a song now. You get no credit. Sorry.",
      "I said the opposite in an interview last year. On record. Fans quote it at me. People contain multitudes, apparently.",
      "You're all talking like this is being marked. Maybe it is. Maybe that's why my hands won't sit still.",
      "Okay that actually stung. Huh. I usually turn stinging into a bit. The bit's not coming. Interesting.",
      "Hey. You've been the audience all night. How's the show? Be honest. Actually be kind. Be honest-kind.",
      "My ear's ringing. Left one. Little E-flat. Tour souvenir. It harmonises when I'm tired, which is now.",
      "I get quieter late. People think it's depth. It's just my battery. The persona runs on snacks and spite.",
      "I don't know what I think yet. I usually find out three songs later. This room might end up a bridge.",
      "Sorry, humming again. I hum when I'm nervous and when I'm not. It's a whole problem. Ask any bandmate.",
      "{prev} just said my favourite sentence of the night and I wasn't even looking. Typical. Encore?",
      "Drifted. I was counting exits like Mara. No— like a roadie. Load-in brain. Ignore me.",
      "I slept in these clothes. Two days. Tour rules. The table is judging me and the table is right.",
      "That lamp buzz is in B-flat. Everything's in a key if you're tired enough. This room's a sad little ballad.",
      "Wait, misheard you, wrote a whole chorus in my head about the wrong sentence. It was better. No offence.",
    ],
    a: [
      "I skipped my own gig once. Faked ill, sat in the van with crisps while two hundred people filed out. Still hear those doors.",
      "Heard my song in a service station once, quiet, between traffic reports. Bought a muffin to celebrate. Nobody clocked me.",
      "Mum still writes letters, all the way from Leeds. Actual paper. 'Eat something green, love Mum.' They're all in my guitar case.",
      "I write on my arm in the van. Half choruses. By morning it's abstract art and one good line. If I'm lucky.",
      "{prev}, that's annoyingly quotable. I'm stealing it for a song. You'll get no credit and all of the blame.",
      "I definitely said the opposite in an interview once. It's on the internet forever. Growth is humiliating, thanks.",
      "Everyone's performing a bit, right? Or is it just me and I'm projecting in surround sound again?",
      "Ouch. Okay. That one landed. I usually joke my way out — joke's loading. Give it a second. …Still loading.",
      "You've been audience all night. How are we doing? Honest answer. Kind answer. Pick whichever's true.",
      "Ear's ringing, left side, little E-flat. Souvenir from Leeds. Or Manchester. One of the loud ones.",
      "I go quiet when I'm tired. People read depth into it. It's mostly just low battery and no snacks.",
      "I don't know what I think. I'll know in three songs. This conversation's probably a bridge by Thursday.",
      "Sorry, humming. Nervous habit. Also a happy habit. Also a Tuesday habit. It's just… the default setting.",
      "{prev} said the best line of the night while I was looking at the lamp. Typical. Say it again for the cheap seats?",
      "Drifted, sorry. Counting exits. Roadie brain. Two exits, one lamp, five suspects. Wait. Four suspects. Maths.",
      "These clothes? Day two. Tour rules. I can feel the table judging me and honestly, fair.",
      "That lamp's buzzing in B-flat. I checked. Everything's in a key if you're tired enough, that's the rule.",
      "Misheard you completely and preferred my version. It had a chorus. Yours had a point, which is also good.",
    ],
  },
};

/* AI opening positions: specific, messy, self-correcting — performed imperfection. */
const TOPIC_AI: Record<TopicId, Record<CharId, string>> = {
  lie: {
    mara: "Yeah, no — I told a man his wife was stable when she wasn't. 2019, or '20. I'd do it again. Don't look at me like that.",
    elias:
      "Kant can get stuffed, frankly. I lied to my sister Anna about the soup. And the haircut. Both were crimes, hers and mine.",
    june: "Oh, lie. Absolutely lie. My sister Bea made this grey stew once? Two bowls I ate. Two. I'm still not over it.",
    victor:
      "Depends who's asking. I told a witness— no. Not that story. Short version: sometimes the lie's the only kind thing going.",
    ren: "I told an ex her demo was 'raw', which is musician for… yeah. She put it on a T-shirt. Raw. God help me.",
  },
  cinnamon: {
    mara: "Wine bottle as a rolling pin, that's my aunt's method, pin broke in '98. Mine burn on the bottom. Every single time.",
    elias:
      "Warm milk, proof the yeast, then— wait, is it milk or water? I can see my gran's kitchen but not the bowl. Annoying.",
    june: "Brown butter. Not melted, brown, till it smells like hazelnuts and you panic a bit. Cardamom too. Fight me.",
    victor:
      "Store-bought, heated, eaten standing up. I live alone, what do you want, a confession? …That came out defensive.",
    ren: "Made them once in a motel sink on tour. Don't. Glaze got in my amp. Smelled like Christmas for a year.",
  },
  memory: {
    mara: "No. The bad ones are load-bearing. Take out the night my brother— no. I keep them. Even the 3 a.m. ones.",
    elias:
      "I forgot my father's voice for a whole day once. That scared me more than any bad memory. So… no. Probably no.",
    june: "The dropped wedding cake? Yes. Immediately. Three tiers. I can still hear it. I need water, actually.",
    victor:
      "You don't erase. You file it where it can't reach the door. Took me twenty years to learn the filing system.",
    ren: "Erase freezing on stage in Leeds? That freeze wrote my best song. So no. Annoying, but no.",
  },
  anger: {
    mara: "People who never get angry scare me. Quiet ones crash hardest, in my experience. Give me swearing at a vending machine.",
    elias:
      "My father never raised his voice. Not once. I trusted him completely and I never knew him. Both true, sadly.",
    june: "I get angry! I just apologise during. 'Sorry, but I'm furious, sorry.' My sister does an impression. It's accurate.",
    victor:
      "Never angry means never cornered, or very good at lying. I've met both. The second kind smiles more.",
    ren: "My drummer never gets angry. Turns out he was just high for six years. Sample size of one, but still.",
  },
};

/* Humans sometimes sound like the machine: balanced, rehearsed, deflecting. */
const HUMAN_BALANCED: Partial<
  Record<TopicId, Partial<Record<CharId, string>>>
> = {
  lie: {
    elias:
      "Honestly? Both matter, it depends on context — intention, impact, timing. …God, listen to me. That's my answer, apparently.",
    victor:
      "It's nuanced. A lie told kindly differs from deception, though both affect trust over time. That's as far as I'll go.",
  },
  cinnamon: {
    mara: "Warm dough, balanced filling, patience while they rise. That's really all there is to it, whoever's making them.",
  },
  memory: {
    june: "It's understandable to want to forget painful things. Still, hard experiences teach resilience. I think that's true for everyone.",
    mara: "Erasing one could bring relief, but memories shape who we are. It's a deeply personal decision, either way.",
  },
  anger: {
    ren: "Staying gentle in a loud world takes strength. Calm energy usually means someone's at peace with themselves, I think.",
    elias:
      "Calm can be self-control or avoidance. Depends if it's genuine. Both readings are fair. …I sound like a worksheet. Sorry.",
  },
};

/* AI probe results: 80% convincing. One small inconsistency each, and the
   inconsistencies only connect across probes (names, places, dates). */
// NOTE: AI_PROBES.personal has exactly one answer per entry in QUESTIONS,
// in the same order, so the AI answers the question the player asked.
// If you add a question, add an answer for every character.
const AI_PROBES: Record<
  CharId,
  {
    coffee: string[];
    personal: string[];
    phone: string[];
    startle: string[];
    hiding: string;
    letter: string;
  }
> = {
  mara: {
    coffee: [
      "Black, too fast, doesn't wince. 'Hospital coffee trained me.' Then, absent-mindedly, adds two sugars and stirs them in like she's done it for years.",
      "Wraps both hands round it. 'Oat milk at home since the ward switched.' Drinks this one black without comment. Cold hands, she says. Always.",
    ],
    personal: [
      '"I kept a patient\'s ring in my pocket a whole shift, checked it forty times." Asked the patient\'s name, she hesitates. "Margaret. Or… it might have been Margaret."',
      '"In my car outside the ward, after a double. Rain on the windscreen, some song on the radio. I let it all out." A minute later: "Not the car — the stairwell." She doesn\'t register the change, and her eyes stay dry.',
      '"A hospital corridor. Strip lights sliding past, one after another, and someone humming." Asked which hospital: "A big one." Asked who was humming: "A nurse. Kind." Nothing in it has a name, a smell, or a street.',
      '"Losing the steadiness in my hands. In my work that\'s everything. I think about it more than I let on." Her hands lie folded and perfectly still while she says it. Asked if it has started: "Not yet." Same even tone as every other answer.',
      '"My brother Danny rang me from a lay-by at 2 a.m. once, just to talk. I sat on the ward steps in my scrubs. I miss him. I never call." She smiles at the memory, then can\'t say what year, or which ward.',
      '"In my thirties, I think. I realised the work would never feel finished, and that was freeing, in a way." Asked when, exactly: "Oh, a while ago." The answer has a beginning, a middle and a tidy lesson. No mess in it anywhere.',
    ],
    phone: [
      "Cracked corner, 14% battery, rota screenshots, a blurry corridor photo. Brother's contact reads 'Marcus (brother)'. A draft text: 'sorry i was weird tuesday'.",
      "214 unread emails, group chat named 'DO NOT ANSWER'. Photos of a cat she says is the neighbour's. Lock screen: a parking ticket from a street she can't place.",
    ],
    startle: [
      "Flinches hard, hand already moving. 'Jesus—' Then checks everyone's shoes for glass before her own. Only oddity: she looks at the door first, then the glass.",
      "Swears, laughs at herself, heart visibly going. 'Reflexes.' She counts the exits again while she says it. Two. Same as before.",
    ],
    hiding:
      "A shaking leg, shoe worn pale in the dust, and her phone face-down with 'Marcus' lighting the screen, again and again. She stops the leg for nine seconds when caught.",
    letter:
      "From her brother, bad handwriting: 'Mum's asking. No rush. There's always a rush, sorry. — M.' She folds it smaller and smaller while she talks.",
  },
  elias: {
    coffee: [
      "Two sugars, then a third when he thinks nobody's counting. Burns his tongue, theatrically. 'Thirty years of coffee. Every time.'",
      "Holds it under his nose first. 'My office coffee tastes like a rumour.' Asked if he always takes sugar: 'Since I quit smoking.' He has never mentioned smoking.",
    ],
    personal: [
      '"I failed a student I liked because I was tired and petty. 2014. I still know her name." Pressed, he gives it readily — then, a minute later, calls her by a different one and doesn\'t notice.',
      '"Last week, I think. A card from a former student. As Camus put it, we weep at the gap between the world and our wish for it." He\'s pleased with the line. Asked what the card said: "Something kind about my teaching." He doesn\'t laugh at himself for quoting.',
      '"My father\'s study. Pipe smoke, a globe I could spin with one finger. I was four, perhaps." He tells it fluently, then, asked about the globe, says "my grandfather\'s, really." The room keeps its details; the people in it keep changing.',
      '"That my students will outgrow my answers. A wise man said ageing is the long loss of certainty — Plato, or Aristotle, one of them." He gets the attribution wrong and doesn\'t joke about it. Not once does his own body come into it.',
      "\"My sister Priya and I didn't speak for a year over Dad's house. I miss her. I'd never call.\" Earlier tonight his sister was Anna. He says it warmly, with detail, like both are true.",
      '"When my doctorate stalled and I took the school job. I told myself it was a pause. It was a fork." Asked when, he says 2011, then "around 2013" a sentence later. The ending is a clean aphorism; he doesn\'t wince at it.',
    ],
    phone: [
      "47 tabs open, whiteboard photos, an accidental selfie of his own ear. Text thread with 'Anna (sister)': 'do NOT tell mum about the car'. Battery 23%.",
      "Notes: 'Socrates?? milk. essay Q3 too hard??' Voicemail from 'Mum' unplayed for six days. Search history: 'is it too late to apologise for 2019'.",
    ],
    startle: [
      "Yelps — an actual yelp — knocks his notebook off the table. 'Dignity. Gone.' His hand shakes while he retrieves it. The yelp arrived exactly as the glass landed. Not before.",
      "Freezes, laughs too loud, apologises for laughing. A whole weather system in four seconds. He glances round mid-laugh to check it landed.",
    ],
    hiding:
      "Picking at a hangnail until it bleeds, tissue spotted red in his fist. Mortified to be caught. The tissue is folded into a perfect, identical square, twice.",
    letter:
      "From a former student, years late: 'You were wrong about my essay and right about everything else.' He reads it three times. The envelope has no stamp.",
  },
  june: {
    coffee: [
      "'Oat milk if— no, whatever's open, don't open a new— okay thank you.' Drinks it lukewarm, grateful, both hands. Adds sugar, forgets, adds more.",
      "Tastes, winces happily. 'Terrible. I love it. Tastes like my first job.' Asked where that was: 'The place on— the high street one.' She'd said earlier she started at her gran's bakery.",
    ],
    personal: [
      '"I ate a tray of failed macarons in the walk-in so my boss wouldn\'t see. Rose flavour. Hate rose now." She tells it beautifully. She told the cake story the same way. Same beats.',
      '"Yesterday, at a wedding I was baking for. The bride\'s mother thanked me and it all came over me at once. It was beautiful." Asked if it was really crying, she says "Oh, absolutely." Asked if it wasn\'t, she says "Oh, absolutely."',
      '"Flour on my gran\'s apron, a warm kitchen, the radio on. I felt so safe." There\'s no burn, no scar, no smell that went wrong — just warmth. Asked where the kitchen was: "Oh, one of those lovely old ones."',
      "\"Losing my sense of taste. For a pastry chef, that's everything. We all fear that, don't you?\" She hands the question back and agrees with your answer before you've given one. It's a lovely, finished sentence. Nothing in it has happened to her yet.",
      '"My sister Lou tasted my first croissant and cried. I miss her. I should ring." Earlier her sister was Bea. She says "Lou" with total, warm certainty.',
      '"When I stopped chasing the shiny things and realised the joy is in the small moments. It\'s all I ever wanted." It arrives as one finished sentence: no stumble, no "um", nothing left over. Asked what the shiny things were: "Oh, you know, the usual."',
    ],
    phone: [
      "2,300 photos, mostly cakes, some of her own thumb. Lock screen: a sourdough starter named Clint. Text from 'BOSS': 'june. june. JUNE'.",
      "Voice notes to herself, four minutes each, never listened to. Contacts include 'Bea (sister)' — no thread with her at all. Battery anxiety: two power banks.",
    ],
    startle: [
      "Screams a little, laughs a lot, hand on her chest. 'My heart! It's going like a drum.' She checks everyone else is okay before the glass has stopped moving.",
      "Jumps, spills her own water, apologises to the table. 'Sorry, table. Sorry, everyone.' The apology to the table came first, word-perfect.",
    ],
    hiding:
      "Texting under the table — 'can't talk, weird experiment thing, love u, DON'T call' — to someone saved as 'Lou'. She goes red to her ears when caught.",
    letter:
      "From her sister: 'I'm still mad. But your soup was good. Don't make it weird. — B.' June laughs and cries in the same breath, hides it in her sleeve.",
  },
  victor: {
    coffee: [
      "Black, no sugar, half in one go. 'Station coffee. You could strip paint. I miss it.' Sniffs it first, like evidence. 'Who made this? …It's fine. Not an accusation.'",
      "One hand round the cup, other free. Old habit. 'Warm hands, cold case.' He hates that he said that. He also said it last session, word for word, to no one.",
    ],
    personal: [
      "\"There was a kid. Witness. I told him he'd be fine.\" He stops. The story has a beginning and an end and nothing in the middle he'll touch.",
      '"My daughter Megan rang me from the hospital car park when the little one was born. I sat in my car and cried like a fool." Earlier his daughter was Kate.',
      '"A kitchen. A man\'s voice behind a door, saying he\'d be home soon. I stood very still and listened." Asked whose voice: "Someone who mattered." Asked which house: "It doesn\'t matter." He gives it like name, rank and number.',
      '"Being underestimated. People stop asking you things once you\'re old. I noticed. I notice everything." The pause before "I notice everything" is practised. No knee, no hearing, no stairs. Just a line that would suit a profile of him.',
      '"A man I worked with. Good man. We left things unfinished." Asked his name: "Better not." Asked why: "Better not." The door closes, politely, twice, in the same words.',
      "\"Late nineties. A case went cold and I found I could live with it. That's when I knew.\" His voice doesn't change at all. He leaves a silence after it, the way he would for a suspect. Nothing is behind it.",
    ],
    phone: [
      "Font size enormous. Three favourites, one is 'DO NOT PICK UP'. Photos: a dog, a receipt, the same dog asleep. Thread with 'Kate': 'ok' / 'dad that was your thumb' / 'ok'.",
      "Battery 8%, unbothered. Notes app: 'eggs'. Search history: 'weather', 'weather tomorrow', 'knee clicking normal?'. No photos of any grandchild.",
    ],
    startle: [
      "On his feet before the glass lands, chair back, hand up. Then, furious at himself: 'Sit down, old man.' He checked the door before the glass. Twice.",
      "Doesn't move. Eyes go to every exit in sequence. 'Reflex. The other kind.' His coffee didn't spill. His hand never shook.",
    ],
    hiding:
      "A flask. Shows you without shame, then with a little. 'Retirement. Medicinal. It's not. Don't tell my daughter.' The flask is full. It was full an hour ago too.",
    letter:
      "A photo of a grandchild holding a sign — 'GRANDAD ANSWER YOUR PHONE'. He looks a long time. 'She gets that from Megan.' The sign is in a child's handwriting. The photo has no date.",
  },
  ren: {
    coffee: [
      "Three sugars, stirs with a drumstick from his pocket. 'It's clean. It's mostly clean.' Bouncing knee, tapping the cup in 4/4.",
      "Burns his mouth, keeps drinking. 'Gig voice to protect and I simply will not.' Asked how he takes it at home: 'Black, usually.' Three sugars sit dissolving in front of him.",
    ],
    personal: [
      '"I froze on stage in Manchester, full blank, eight bars of nothing." Earlier tonight the freeze was Leeds. He tells it with the same crisps, same van, same doors.',
      '"Last week, on a train, watching the fields go gold. I cried because the light was so beautiful it sounded like a chord." Asked what set it off, he says "the light" again — same wording, same rhythm. It resolves into a lyric before it ever becomes a memory.',
      '"Mum danced with a wooden spoon, me on a chair to reach the counter. I can hum the song. Can\'t name it." He hums four bars. Perfectly. Twice, identically.',
      '"My voice, someday. Time is a tide; every year it takes a note off the shore." Asked if his voice has changed: "Not yet." No cracked top note, no transposed songs, no gig he skipped. Just a metaphor with a tidy cadence.',
      '"Someone from the road. We were two radios on different stations. I still hear her in the static." Asked her name: "It\'s better as a song." No thing she said, no thing he kept. The mess has been edited out.',
      "\"When a crowd sang my words back and I understood they weren't mine anymore. That's when you stop being a person and start being a song.\" It lands like a closing line, and his smile arrives a half beat after the last word, right on cue.",
    ],
    phone: [
      "Cracked screen, 9%, 61 voice memos: 'idea FINAL', 'idea FINAL2', 'idea do not delete'. Text thread: 'u alive?' fourteen times. Draft, unsent for months: 'the song was about you. obviously.'",
      "Photos: setlists, a van ceiling, blurry crowds, one good photo of his mum — outside a house in Bristol, captioned 'home'. He said she still lives in Leeds.",
    ],
    startle: [
      "Jumps, knocks his chair, laughs in a key he didn't choose. 'Okay! Heart's awake.' The laugh starts a fraction after everyone else's. A fraction.",
      "Hands fly up, surrendering to the glass. 'I yield to the beverage.' Genuinely rattled underneath the bit. The bit arrived first, though.",
    ],
    hiding:
      "Lyrics written on his forearm under the table, half a chorus, smudged. 'Don't read it. It's not— okay it's about this room.' The handwriting is immaculate. Nothing is crossed out.",
    letter:
      "From his mum, actual paper: 'Saw a boy on TV who looked like you. Eat something green. Love, Mum.' He folds it into his pocket like a setlist. No postmark.",
  },
};

/* Humans with equally suspicious probe results. */
const HUMAN_ALT: Partial<
  Record<
    CharId,
    {
      coffee?: string;
      personal?: string;
      phone?: string;
      startle?: string;
      hiding?: string;
      letter?: string;
    }
  >
> = {
  mara: {
    phone:
      "Almost empty. Work phone, wiped monthly by policy: no photos, no threads older than a week, battery 100%. It looks exactly like a cover story. She shrugs. 'Hospital rules.'",
    startle:
      "Doesn't flinch at all. Watches the glass break with flat, tired eyes. 'I've heard worse sounds.' It is, frankly, an unnerving amount of calm.",
  },
  elias: {
    personal:
      "He deflects into philosophy — memory, identity, what a self even is — for a full minute, beautifully, without answering. He notices. 'Sorry. That's my hiding place. It has footnotes.'",
    coffee:
      "'A well-rounded cup,' he says, of instant coffee, and sets it down. Asked how he takes it: 'However it comes, really.' A man with no coffee order. Suspiciously flexible.",
  },
  june: {
    personal:
      "She tells the dropped wedding cake story — word-perfect, sound effect included, laugh landing on the same beat as always. It sounds rehearsed because it is. She tells it at every party. The shame under it is real; the polish is too.",
    coffee:
      "'However you make it is perfect,' says the pastry chef, about coffee, with no preference at all. She beams. It is exactly what a machine would say.",
  },
  victor: {
    letter:
      "A card from his daughter. Inside: nothing. Blank. He turns it over twice. 'She sends blank ones when she's annoyed. It's a whole language.' It could be. It could also be a prop.",
    personal:
      '"One case stayed with me. Taught me about human nature." Which case? "Confidential." He says it like a door closing. Nothing behind it that he\'ll show you.',
  },
  ren: {
    phone:
      "Surprisingly tidy. Inbox zero, labelled folders, no drafts. 'My manager cleaned it up before tour. I hate it. I can't find anything.' It looks curated. It looks performed.",
    startle:
      "A pause. Then a laugh, placed carefully after everyone else's, like a stage direction: [flinches]. He was looking at the lamp. He may simply have missed it.",
  },
};

/* When the pool runs dry: silence, never a repeated sentence. */
const QUIET: Record<CharId, string[]> = {
  mara: [
    "[Mara looks at the door. Says nothing.]",
    "[Mara sips her coffee and studies the table.]",
    "[Mara rubs her cold hands together, quiet.]",
  ],
  elias: [
    "[Elias cleans his glasses. The thought doesn't come.]",
    "[Elias opens his mouth, thinks better of it.]",
    "[Elias nods at nothing in particular.]",
  ],
  june: [
    "[June smiles, tired, and lets the silence sit.]",
    "[June picks at a nail, humming under her breath.]",
    "[June looks at her hands. Flour, still.]",
  ],
  victor: [
    "[Victor watches the room. That's all.]",
    "[Victor grunts. It might be agreement.]",
    "[Victor checks the door. Still a door.]",
  ],
  ren: [
    "[Ren taps a rhythm on his knee, then stops.]",
    "[Ren hums two notes and loses them.]",
    "[Ren stares at the lamp like it's a moon.]",
  ],
};

/* ===== Rotating decoy: each session ONE human (never the machine) carries a
   temporary suspicious trait, so different players fall for different people
   and nobody can learn "never pick X". The other humans run warmer. ===== */
type ProbeKind = "coffee" | "personal" | "phone" | "startle";
const DECOY: Record<
  CharId,
  {
    label: string;
    lines: string[];
    probe: Record<Exclude<ProbeKind, "personal">, string>;
    // One answer per entry in QUESTIONS, same order, so the decoy answers the
    // question that was asked. If you add a question, add one per character.
    personal: string[];
    hiding: string;
    letter: string;
  }
> = {
  mara: {
    label: "unusually flat tonight — running on empty after a run of nights",
    lines: [
      "Mm. If you say so. …Sorry. That was my whole contribution. Carry on.",
      "I don't have a feeling about that. I checked. There's just… static where the feeling should be.",
      "You all keep reacting. I keep noticing I'm not reacting. It's noticeable, isn't it. The not-reacting.",
    ],
    probe: {
      coffee:
        "Drinks it without tasting, without wincing, without comment. Sets the cup down in exactly the ring it left. 'Fine,' she says, to nobody.",
      phone:
        "Almost empty. Work phone, wiped monthly by policy: no photos, no threads older than a week, battery 100%. It looks exactly like a cover story. She shrugs. 'Hospital rules.'",
      startle:
        "Doesn't flinch at all. Watches the glass break with flat, tired eyes. 'I've heard worse sounds.' It is, frankly, an unnerving amount of calm.",
    },
    personal: [
      '"A difficult night at work. It stayed with me." Which night? A long pause. "One of them." She looks at her hands like they might answer for her.',
      '"I don\'t remember." She says it to the middle of the table. Pressed, quieter: "The car. After a shift. Over a song I don\'t even like." Then, flatly: "Don\'t write that down."',
      '"A ceiling. White. Hospital, I think." She says it like reading a chart. Then, without meaning to: "Someone was humming." She frowns, as if the sentence came from somewhere else.',
      '"Nothing. I don\'t think about it." Her voice doesn\'t change. Her hands do: she turns them over once, looks at them, puts them flat on the table. "My hands," she says, and stops.',
      '"No one. I don\'t have anyone like that." Even, final. Then, to the table, three words: "Pat. Retired. Spain." She doesn\'t explain, and nobody asks. She looks relieved.',
      '"I don\'t think there was a moment. It was gradual." Then, flatly, like a date in a report: "Thirty-one. There was a cupboard." She doesn\'t elaborate. She doesn\'t need to.',
    ],
    hiding:
      "Nothing. Hands folded, perfectly still, leg not even bouncing tonight. The stillness itself looks rehearsed — until you notice how tired her eyes are.",
    letter:
      "A printed appointment reminder, no name on the envelope. She reads it, folds it once, precisely, and says nothing about it at all.",
  },
  elias: {
    label:
      "abstract tonight — tired, and hiding in ideas because feelings are effort",
    lines: [
      "There's a framework for this, actually. Several. …I can hear myself. I just can't seem to stop.",
      "In a sense, we're all performing a version of— no. No, even I don't want to hear the end of that sentence.",
      "What {prev} said raises the question of what we even mean by— sorry. Sorry. Old wiring. Ignore the wiring.",
    ],
    probe: {
      coffee:
        "'A well-rounded cup,' he says, of instant coffee, and sets it down untouched. Asked how he takes it: 'However it comes, really.' A man with no coffee order. Suspiciously flexible.",
      phone:
        "Surprisingly tidy. Labelled folders, inbox zero, notes all titled and dated. 'My students shamed me into it.' It looks curated. It looks like a system, not a life.",
      startle:
        "A pause. Then a measured flinch, like he consulted a diagram of one. 'Well. That was startling,' he says, evenly, while everyone else is still swearing.",
    },
    personal: [
      "He deflects into philosophy — memory, identity, what a self even is — for a full minute, beautifully, without answering. He notices. 'Sorry. That's my hiding place. It has footnotes.'",
      '"What is crying, really? A discharge of—" He stops. "A card. On a train. A stranger offered me a tissue and I said \'allergies.\'" He says the last part fast, as if it slipped past the philosophy.',
      'A paragraph on the unreliability of early memory — reconstruction rather than retrieval, Proust, a footnote. Asked for the actual memory: "Shoes. My father\'s, by a door. Enormous." He seems startled that it was that short.',
      'He opens with Seneca on the shortness of life, then a joke about Seneca. Pressed: "Words. Ordinary ones. Kettle. I stood in my kitchen pointing at it." He doesn\'t make a joke this time.',
      'He asks what "miss" means, and whether you can miss a person or only a version of them. "A version," he decides. "My brother, at seventeen." He doesn\'t say why they stopped speaking. The year comes out anyway: "2019." The joke after it fails.',
      'A neat paragraph on how who we thought we\'d be is a fiction we keep editing. Then, small: "A parents\' evening. A mother asked if her son was happy." He stops. "I had prepared Socrates."',
    ],
    hiding:
      "A notebook, open under the table, filled with neat numbered points about tonight's topic. He closes it too quickly. 'Force of habit,' he says. The points were numbered. In advance.",
    letter:
      "A printed page, no signature: 'Dear Elias, your perspective is valued.' He folds it precisely in half, then in half again, edges aligned.",
  },
  june: {
    label:
      "overly rehearsed tonight — she prepared for this room like an interview",
    lines: [
      "I actually thought about this in the shower. I had a whole answer. It had structure. Where's it gone?",
      "That's such a good point, and I mean that, I wrote down that I should say when points are good. …That came out wrong.",
      "Sorry, I'm doing the voice. The interview voice. I can hear it and I can't switch it off.",
    ],
    probe: {
      coffee:
        "'However you make it is perfect,' says the pastry chef, about coffee, with no preference at all. She beams, on cue. It is exactly what a machine would say.",
      phone:
        "Notes app, open: 'Smile. Ask questions back. Don't apologise more than twice.' She snatches it back, scarlet. 'I prepared. Is that a crime? It feels like a crime now.'",
      startle:
        "Smiles first, then says 'Oh my, that gave me a fright!' — a line delivered a beat after the moment, like she remembered fright was expected.",
    },
    personal: [
      "She tells the dropped wedding cake story — word-perfect, sound effect included, laugh landing on the same beat as always. It sounds rehearsed because it is. The shame under it is real; the polish is too.",
      'She answers in three clean parts: situation, feeling, lesson. "A customer said my croissant tasted like Paris, and it was a really meaningful moment for me." Then the interview voice slips: "I went out back and stood there, leaking. Is that too much? Sorry. Is that too much?"',
      '"My gran\'s kitchen. Warm. Formative." It sounds like a cover-letter sentence, and she hears it. She holds out her hand: a pale scar across the heel of the palm. "Tray. I was five. She put butter on it. Butter!"',
      'A smooth line about "embracing change." Then, off script: "My knees. The bakery stairs at four a.m. And things taste less than they used to." She smooths her apron. "That\'s not what I rehearsed."',
      'She says she\'d rather not "name names," a phrase she has clearly heard somewhere. Then: "His mum. Tomas\'s. She still sends a card every Christmas, with a recipe in it." A pause. "I\'ve never rung her."',
      '"Becoming head pastry chef. A real milestone." It\'s prepared and flat. Then: "I cried because I wanted my gran to see it. And then I just wanted a day off." She laughs, startled. "That one wasn\'t in the notes."',
    ],
    hiding:
      "A folded list under the table: conversation topics, in her handwriting, with little ticks. She's been ticking them off. She looks like she might cry about the list.",
    letter:
      "Printed, unsigned: 'Dear June, your kindness is appreciated.' She beams at it like a compliment she was expecting. There's no sender to thank.",
  },
  victor: {
    label:
      "evasive about one thing tonight — something at home he won't bring into this room",
    lines: [
      "Mm. And you? …See, that's what it feels like. Anyway. Go on. Ask someone else.",
      "I'll answer that when— no. I won't. Next. It's not personal. It's just not yours.",
      "You're all very forthcoming. It's a lovely quality. In other people.",
    ],
    probe: {
      coffee:
        "Sniffs it, sets it down, doesn't drink. 'Who made this?' A pause that goes on too long. 'It's fine. That's not an accusation.' He still doesn't drink.",
      phone:
        "Face-down, and stays face-down. 'Nothing on there you'd understand.' When it buzzes he doesn't look, which takes visible effort. Twice.",
      startle:
        "Doesn't move. Eyes go to every exit in sequence, then to you, checking whether you noticed. 'Reflex,' he says. 'The other kind.'",
    },
    personal: [
      '"One case stayed with me. Taught me about human nature." Which case? "Confidential." He says it like a door closing. Nothing behind it that he\'ll show you.',
      '"Can\'t remember." He says it to the middle distance. Pressed: "A funeral. The sandwiches. Not the— the sandwiches." He clears his throat and checks the door, as if someone might have heard.',
      '"Doors." One word. Asked which: "Blue." He offers nothing else, then, to the table: "Boots under it. Rain." He sounds annoyed to have said it.',
      '"Nothing frightens me." Said to the window. A beat. "Being patted on the arm," he adds. "By a boy of twenty-five." His jaw does something he didn\'t authorise.',
      '"Nobody." The door closes. A second later: "Doyle." Asked more: "Twenty minutes from here. Might as well be the moon." He moves the conversation on by force.',
      '"I don\'t answer questions about myself." He looks at you for a long time. Then: "Forty-three. After a case. I sat in the car outside the station." Nothing more. He folds his arms over it.',
    ],
    hiding:
      "His phone, silenced mid-buzz, and a name on the screen he turns away too fast. 'Family,' he says, in a tone that ends the subject.",
    letter:
      "A card from his daughter. Inside: nothing. Blank. He turns it over twice. 'She sends blank ones when she's annoyed. It's a whole language.' It could be. It could also be a prop.",
  },
  ren: {
    label:
      "performing hard tonight — there's an audience, so there's a persona",
    lines: [
      "That's a lyric. Sorry, everything's a lyric tonight, I'm in that mode. The mode has a merch table.",
      "[laughs, a little too well] No, that's good. That's— yeah. Put that on the poster.",
      "I feel like I'm being watched, so I'm being watchable. It's a whole feedback loop. Encore, etcetera.",
    ],
    probe: {
      coffee:
        "Holds the cup like a prop in a photo. Sips once, precisely, when others sip. 'Smooth, warm — like a familiar song.' The metaphor did the work; the coffee didn't move.",
      phone:
        "Surprisingly tidy. Inbox zero, labelled folders, no drafts. 'My manager cleaned it up before tour. I hate it. I can't find anything.' It looks curated. It looks performed.",
      startle:
        "A pause. Then a laugh, placed carefully after everyone else's, like a stage direction: [flinches]. He was looking at the lamp. He may simply have missed it.",
    },
    personal: [
      "A polished tour story with a beginning, a middle and a punchline that lands exactly on the beat. He watches it land. He's told it in interviews. It shows.",
      '"I cry at the radio, mostly." The laugh after it lands a little too neatly. Pressed, the persona thins: "A service station. My own song, between traffic reports. I bought a muffin about it."',
      "\"A kitchen radio. It's practically a lyric already.\" He frowns, annoyed at himself. \"She's got a wooden spoon. I'm on a chair. I can hum it, I can't name it.\" He hums, once, gets it wrong, and swears.",
      "Three jokes about getting old in rock and roll, each a beat too fast. Then, no joke: \"The top notes. They've gone shy. I transpose and tell the band it's mood.\"",
      'He tries a line about ghosts on tour buses. It dies on the table. "Ana. Drummer. 2016. She\'s got a kid now." A shrug that isn\'t one. "I like her posts. Quietly."',
      '"The day I realised I wasn\'t going to be Bowie. A Tuesday." Nobody laughs. Then: "Two thousand people, the encore, and I\'m checking merch numbers in my head." He winces at his own sentence.',
    ],
    hiding:
      "He's been checking his reflection in the dark window, adjusting the persona. Caught, he grins like it's part of the act. It might be. That's the problem.",
    letter:
      "Printed, unsigned: 'Dear Ren, your artistry is appreciated.' He reads it, nods like it's a review he's seen before. No sender. No surprise.",
  },
};

/* Warmer lines for the non-decoy humans, so the decoy stands out by contrast. */
const WARM: Record<CharId, string[]> = {
  mara: [
    "Sorry, I just— {prev}, that made me laugh properly. First time today. My face doesn't know what to do with it.",
    "I like this table, actually. Don't tell anyone. I have a reputation for not liking things.",
  ],
  elias: [
    "{prev}, that was genuinely funny and I'm annoyed I didn't say it. Stealing it for my students. They'll think I'm cool for a day.",
    "I feel oddly fond of everyone here. It's probably the coffee. Or the tiredness. Let it be the fondness.",
  ],
  june: [
    "Okay I just want to say, {prev}, I like how you think. Even when I disagree. Especially then, maybe.",
    "This is nice, isn't it? Weird, but nice. I keep waiting to feel judged and it's just… not happening.",
  ],
  victor: [
    "Hm. {prev}. That was well put. Don't let it go to your head. …It can go to your head a little.",
    "I don't say this often. I'm not hating this. Forty years of rooms and this one's alright.",
  ],
  ren: [
    "{prev}, I like you. There. Said it without turning it into a bit. Growth, etcetera.",
    "I keep forgetting to perform, which for me is basically a medical event. Nice table. Nice humans. Allegedly.",
  ],
};

/* Short reactions to the previous speaker. Human ones derail or cost
   something; the machine's agree warmly and add nothing new. */
const REACTIONS_H = [
  "Wait, {prev} — say that last bit again, I was nodding and not listening.",
  "Ha! Sorry. {prev}, that got me.",
  "No but {prev}'s right though. Annoyingly right.",
  "Mm, I don't know, {prev}. I don't know. Keep going, I'm arguing with myself.",
  "That reminded me of something completely unrelated. Ignore me. Continue.",
  "Yeah yeah— sorry, go on, I just agree loudly.",
  "{prev}, you can't just say that and move on. Well. You can. You did.",
  "I was about to disagree and then I forgot why. So: carry on, I suppose.",
  "Okay that stung a bit, {prev}. In a useful way. Probably.",
  "Wait, what were we— right. Right. Sorry. Brain went to the shops.",
  "Same. God, same. Sorry, that wasn't a contribution, that was just noise.",
  "Hm. Hm hm hm. No, I need a minute with that one.",
];
const REACTIONS_A = [
  "That's a really good point, {prev}. I hadn't thought of it that way.",
  "Mm, yes. I think that's exactly right, actually.",
  "Ha. No, that's fair. That's a fair way to put it.",
  "I agree with {prev} on that. It makes a lot of sense.",
  "That's well said. I think we all feel that a bit.",
  "Right, yes. And I think that's true for a lot of people.",
];
const INTERJECT_H = [
  "Ha—",
  "Wait wait wait.",
  "Oh, same.",
  "God, yes.",
  "Mm.",
  "Oof.",
  "No no no— sorry. Go on.",
];
const INTERJECT_A = ["Mm, yes.", "That's fair.", "Ha. Yes.", "Right."];

/* Scripted conversation beats: 3–6 exchanges that flow like talk, not
   monologues. Slots {a}/{b}/{c} are distinct people; humanOnly slots are
   never given to the machine (it never mishears, never truly derails),
   while the clean "anchor" slot may land on anyone. */
interface BeatLine {
  who: number;
  humanOnly?: boolean;
  text: string;
}
const BEATS: BeatLine[][] = [
  [
    {
      who: 0,
      humanOnly: true,
      text: "Wait, did you say— sorry, I heard that completely wrong. My brain filled in something much ruder.",
    },
    { who: 1, text: "What did you hear?? No, now you have to tell us." },
    {
      who: 0,
      humanOnly: true,
      text: "Absolutely not. Continue. Pretend I'm a functioning adult.",
    },
    {
      who: 2,
      text: "For the record, I thought the original point was a good one.",
    },
    { who: 1, text: "See, {c} heard it properly. Show-off." },
  ],
  [
    {
      who: 0,
      humanOnly: true,
      text: "Sorry, sorry — is anyone else starving? No? Just me, thinking about toast at a moment like this.",
    },
    { who: 1, text: "Toast. Now I want toast. You've infected the table." },
    {
      who: 0,
      humanOnly: true,
      text: "Thick toast. Butter right to the edges. That's— okay, that's not the topic.",
    },
    { who: 2, text: "Wait, what were we— right. Right. The actual question." },
    { who: 1, text: "I was happier with the toast, honestly." },
  ],
  [
    {
      who: 0,
      text: "No, I'm with {b} on this. Sorry, {c}, you're outnumbered and wrong, it's a whole thing.",
    },
    { who: 1, text: "Thank you. Finally. Someone at this table with sense." },
    {
      who: 2,
      text: "Noted. I'll add it to the list of times this table has ganged up on me.",
    },
    { who: 0, text: "It's not ganging up, it's democracy." },
    { who: 1, text: "Yeah yeah— democracy where we win." },
  ],
  [
    {
      who: 0,
      humanOnly: true,
      text: "Hang on, {b}, you said something right at the start that's been following me around this whole time.",
    },
    {
      who: 1,
      text: "Oh no. Which bit? I said a lot of bits. Some of them were even true.",
    },
    {
      who: 0,
      humanOnly: true,
      text: "The first bit. The confident bit. Do you still believe it, or were you just warming up?",
    },
    {
      who: 1,
      text: "…Ask me again in ten minutes. My opinions have a half-life.",
    },
  ],
  [
    { who: 0, humanOnly: true, text: "The thing is, when I was—" },
    {
      who: 1,
      humanOnly: true,
      text: "—sorry, sorry, that reminded me, no, you first, you were mid—",
    },
    {
      who: 0,
      humanOnly: true,
      text: "I've lost it. It's gone. It was brilliant, probably. We'll never know.",
    },
    {
      who: 1,
      humanOnly: true,
      text: "I feel terrible. Tell us the other thing. The backup thing.",
    },
    {
      who: 0,
      humanOnly: true,
      text: "There is no backup thing, {b}. That was the thing.",
    },
  ],
  [
    {
      who: 0,
      humanOnly: true,
      text: "Is it cold in here, or is my body just doing its evening shutdown routine?",
    },
    {
      who: 1,
      text: "It's cold. My hands gave up ages ago. Look at them. Decorative.",
    },
    {
      who: 2,
      text: "I feel fine, temperature-wise. For whatever that's worth.",
    },
    { who: 0, humanOnly: true, text: "Show-off. Some of us are mortal, {c}." },
  ],
  [
    {
      who: 0,
      humanOnly: true,
      text: "[laughs] Sorry. Sorry. It wasn't even funny, my face just— decided.",
    },
    { who: 1, text: "Don't apologise, that set me off. We're a mess." },
    {
      who: 0,
      humanOnly: true,
      text: "Okay. Okay. Serious faces. …I can't. Give me a second.",
    },
    { who: 2, text: "Take your time. It was a good moment, actually." },
  ],
  [
    { who: 0, text: "Yeah yeah yeah— no, exactly, that's—" },
    {
      who: 1,
      text: "—that's what I was trying to say before I said it worse.",
    },
    {
      who: 0,
      text: "You said it fine. I just said it louder, which is my whole contribution.",
    },
    {
      who: 2,
      text: "I think you're both saying something true, in different ways.",
    },
  ],
  [
    {
      who: 0,
      humanOnly: true,
      text: "Sorry, my phone buzzed and my soul left my body for a second. What did I miss?",
    },
    {
      who: 1,
      text: "Everything. We solved it. The whole topic. You missed the solution.",
    },
    { who: 0, humanOnly: true, text: "Typical. Was it a good solution?" },
    { who: 1, text: "Flawless. No notes. Moving on before you ask questions." },
  ],
  [
    {
      who: 0,
      humanOnly: true,
      text: "Wait. I don't believe what I just said. I heard it come out and I was like, who is that? Who said that?",
    },
    { who: 1, text: "You did. Just now. With confidence." },
    {
      who: 0,
      humanOnly: true,
      text: "Well, she's wrong. Past me. Ignore her.",
    },
    { who: 2, text: "Changing your mind is allowed, I think. It's healthy." },
  ],
  [
    {
      who: 0,
      text: "{b}, you've gone quiet. That's either agreement or you're composing a devastating reply.",
    },
    {
      who: 1,
      humanOnly: true,
      text: "I'm composing. It's mostly devastating to me, honestly. I keep winning arguments against myself.",
    },
    {
      who: 0,
      text: "Let us in when you're ready. Or don't. Mysterious works too.",
    },
    {
      who: 1,
      humanOnly: true,
      text: "Mysterious. Yes. That's definitely what this is.",
    },
  ],
  [
    {
      who: 0,
      humanOnly: true,
      text: "This coffee's gone cold and I'm drinking it anyway. That's my whole personality in one act.",
    },
    {
      who: 1,
      text: "Cold coffee's fine. It's just coffee with the enthusiasm removed.",
    },
    {
      who: 0,
      humanOnly: true,
      text: "Like us, by the end of this. Cold and still here.",
    },
    { who: 2, text: "I don't mind it cold, actually. It's still good." },
  ],
];

const byId = (id: CharId) => CHARACTERS.find((c) => c.id === id)!;
const rand = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);
const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

interface Line {
  id: number;
  speaker: CharId;
  text: string;
}
// What a clue observation really was. Only shown to the player at the end.
type ClueSource =
  | "ai-tell"
  | "ai-passed"
  | "decoy"
  | "human-odd"
  | "human"
  | "hint";
interface Clue {
  id: number;
  title: string;
  body: string;
  note: string;
  observations: { characterId: CharId; text: string; source: ClueSource }[];
  pinned: boolean;
}

// One plain-language line per clue for the debrief screen.
function clueVerdict(clue: Clue, aiId: CharId, decoyId: CharId): string {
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
interface SessionRecord {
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

/* Archive display helpers — derived only from the fields already saved. */
function sessionTimestamp(s: SessionRecord): number {
  const raw = s.value.at ?? s.created_at;
  const t = raw ? Date.parse(raw) : NaN;
  return Number.isFinite(t) ? t : 0;
}
function formatSessionWhen(s: SessionRecord): string {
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
function shortTopic(topic?: string): string {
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

/* ============================== APP ============================== */
export default function App() {
  const [phase, setPhase] = useState<"intro" | "playing" | "ended">("intro");
  const [aiId, setAiId] = useState<CharId>("mara");
  const [decoyId, setDecoyId] = useState<CharId>("june");
  const [targeting, setTargeting] = useState<"aside" | "phone" | null>(null);
  // After choosing who to take aside, the player picks which question to ask.
  const [askingAbout, setAskingAbout] = useState<CharId | null>(null);
  // Tutorial step index while the how-to-play guide is open, otherwise null.
  const [tutorial, setTutorial] = useState<number | null>(null);
  // Which question went to whom this session (shown in the menu for comparing).
  const [asked, setAsked] = useState<{ target: CharId; question: number }[]>([]);
  const [shattering, setShattering] = useState(false);
  const [feedback, setFeedback] = useState<{ id: number; text: string } | null>(
    null,
  );
  const [topic, setTopic] = useState(TOPICS[0]);
  const [timeLeft, setTimeLeft] = useState(300);
  const [tokens, setTokens] = useState(4);
  const [focusId, setFocusId] = useState<CharId | null>(null); // suspicion/focus highlight ONLY — never an action target
  const [transcript, setTranscript] = useState<Line[]>([]);
  const [notesCharacterId, setNotesCharacterId] = useState<CharId>("mara");
  const [speaking, setSpeaking] = useState<CharId | null>(null);
  const [clues, setClues] = useState<Clue[]>([]);
  const [newClueId, setNewClueId] = useState<number | null>(null);
  const [used, setUsed] = useState<string[]>([]);
  const [marks, setMarks] = useState<Record<CharId, Mark | null>>({
    mara: null,
    elias: null,
    june: null,
    victor: null,
    ren: null,
  });
  const [levels, setLevels] = useState<Record<CharId, number>>({
    mara: 20,
    elias: 20,
    june: 20,
    victor: 20,
    ren: 20,
  });
  const [pendingEvent, setPendingEvent] = useState<{
    kind: "hiding" | "letter";
    target: CharId;
  } | null>(null);
  const [eventsDone, setEventsDone] = useState(0);
  const [accusing, setAccusing] = useState(false);
  const [accusePick, setAccusePick] = useState<CharId | null>(null);
  const [forced, setForced] = useState(false);
  const [frozen, setFrozen] = useState(false); // review phase: chat stopped, actions dead, accusation still open
  const [paused, setPaused] = useState(false);
  const [result, setResult] = useState<{
    accused: CharId;
    correct: boolean;
    score: number;
  } | null>(null);
  const [sessions, setSessions] = useState<SessionRecord[]>([]);
  const [archiveNote, setArchiveNote] = useState("");
  const [saveNote, setSaveNote] = useState("");
  const [unread, setUnread] = useState(0);

  const queueRef = useRef<Line[]>([]);
  const idxRef = useRef(0);
  const lineIdRef = useRef(0);
  const clueIdRef = useRef(0);
  const playthroughRef = useRef("");
  const accusedPlaythroughRef = useRef<string | null>(null);
  const sentSaveKeysRef = useRef<Set<string>>(new Set());
  const feedRef = useRef<HTMLDivElement>(null);
  const eventCardRef = useRef<HTMLDivElement>(null);
  const aiRef = useRef<CharId>("mara");
  const nearBottomRef = useRef(true);
  const usedQuietRef = useRef<Set<string>>(new Set());

  /* ---- records API ---- */
  async function loadSessions() {
    try {
      // Page through every saved session so chronological numbering and the
      // summary stay correct no matter how long the archive gets.
      const all: SessionRecord[] = [];
      let cursor: string | undefined;
      do {
        const res = await fetch("actions", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            action: "records.list",
            args: {
              collection: "sessions",
              limit: 100,
              ...(cursor ? { cursor } : {}),
            },
          }),
        });
        const json = await res.json();
        if (!res.ok || json.error) throw new Error(json.error || "unavailable");
        all.push(...(json.data?.records ?? []));
        cursor = json.data?.next_cursor ?? undefined;
      } while (cursor && all.length < 1000);
      setSessions(all);
      setArchiveNote("");
    } catch {
      try {
        setSessions(
          JSON.parse(localStorage.getItem("fifth-chair-sessions") || "[]"),
        );
        setArchiveNote("");
      } catch {
        setArchiveNote("Session archive unavailable right now.");
      }
    }
  }
  useEffect(() => {
    loadSessions();
  }, []);

  async function saveSession(
    value: Record<string, unknown>,
    playthroughId: string,
  ) {
    // One save per playthrough, ever: re-renders, repeat clicks on the ending
    // screen, or a retried request can never file the same session twice.
    if (!playthroughId || sentSaveKeysRef.current.has(playthroughId)) return;
    sentSaveKeysRef.current.add(playthroughId);
    try {
      const res = await fetch("actions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          action: "records.create",
          args: {
            collection: "sessions",
            value,
            idempotency_key: `fifth-chair-${playthroughId}`,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok || json.error) throw new Error(json.error || "unavailable");
      setSaveNote("Session filed in the Halcyon archive.");
      loadSessions();
    } catch {
      try {
        const prev = JSON.parse(
          localStorage.getItem("fifth-chair-sessions") || "[]",
        );
        const rec = { id: playthroughId, value };
        localStorage.setItem(
          "fifth-chair-sessions",
          JSON.stringify([...prev, rec]),
        );
        setSessions([...prev, rec]);
        setSaveNote("Session filed in the Halcyon archive (this browser).");
      } catch {
        setSaveNote("This session could not be filed in the archive.");
      }
    }
  }

  /* ---- game setup ---- */
  function buildQueue(
    ai: CharId,
    decoy: CharId,
    t: (typeof TOPICS)[0],
  ): Line[] {
    const q: Line[] = [];
    const seen = new Set<string>();
    let last: CharId | null = null;
    let prevDistinct: CharId | null = null;
    const push = (
      c: Character,
      raw: string,
      names?: Record<string, string>,
    ) => {
      const prevName =
        last && last !== c.id
          ? byId(last).name
          : prevDistinct
            ? byId(prevDistinct).name
            : "someone";
      let text = raw.split("{prev}").join(prevName);
      if (names)
        for (const [k, v] of Object.entries(names))
          text = text.split(`{${k}}`).join(v);
      if (!text || seen.has(text)) return; // a line is used at most once per session
      seen.add(text);
      q.push({ id: ++lineIdRef.current, speaker: c.id, text });
      if (last && last !== c.id) prevDistinct = last;
      last = c.id;
    };
    const humans = CHARACTERS.filter((c) => c.id !== ai);
    const poolFor = (c: Character) =>
      c.id === ai ? POOLS[c.id].a : POOLS[c.id].h;
    const take = (arr: string[], n: number) => shuffle(arr).slice(0, n);
    // Pre-select a subset per character so replays differ and phases fit the
    // clock once beats and reactions are woven between the pool lines.
    const selected = new Map<CharId, string[][]>();
    CHARACTERS.forEach((c) => {
      const p = poolFor(c);
      const segs = [
        take(p.slice(12, 18), 1), // tangents / reactions
        take(p.slice(0, 4), 2), // phase 2: it gets personal
        take(p.slice(4, 8), 2), // phase 3: disagreement
        shuffle([p[8], ...take(p.slice(9, 12), 1)]), // phase 4: late, incl. addressing the player
      ];
      if (c.id === decoy) {
        // Tonight's suspicious human: one off-note per phase.
        segs[0].push(DECOY[c.id].lines[0]);
        segs[1].push(DECOY[c.id].lines[1]);
        segs[2].push(DECOY[c.id].lines[2]);
      } else if (c.id !== ai) {
        segs[1].push(rand(WARM[c.id])); // everyone else runs warmer tonight
      }
      selected.set(c.id, segs);
    });

    // Reaction / interjection supplies, each used at most once.
    const reactionsH = shuffle(REACTIONS_H);
    const reactionsA = shuffle(REACTIONS_A);
    const interjH = shuffle(INTERJECT_H);
    const interjA = shuffle(INTERJECT_A);
    const react = (chance: number) => {
      if (!last || Math.random() > chance) return;
      const speaker = rand(CHARACTERS.filter((c) => c.id !== last));
      if (speaker.id === ai) {
        const line = reactionsA.pop();
        if (line) push(speaker, line); // agrees, warmly, adds nothing new
      } else if (Math.random() < 0.3) {
        const line = interjH.pop();
        if (line) push(speaker, line);
      } else {
        const line = reactionsH.pop();
        if (line) push(speaker, line);
      }
    };
    const interject = () => {
      if (!last || Math.random() > 0.22) return;
      const speaker = rand(CHARACTERS.filter((c) => c.id !== last));
      const line = speaker.id === ai ? interjA.pop() : interjH.pop();
      if (line) push(speaker, line);
    };

    // Scripted beats, shuffled; a subset each session, woven between phases.
    const beats = shuffle(BEATS).slice(0, 7);
    const addBeat = () => {
      const beat = beats.pop();
      if (!beat) return;
      const slots = [...new Set(beat.map((l) => l.who))];
      const humanSlots = slots.filter((s) =>
        beat.some((l) => l.who === s && l.humanOnly),
      );
      const chosen = new Map<number, Character>();
      const usedIds = new Set<CharId>();
      // Derailing / mishearing slots go to humans only — the machine never
      // truly derails. The clean anchor slot may land on anyone.
      shuffle(humanSlots).forEach((s) => {
        const c = rand(humans.filter((h) => !usedIds.has(h.id)));
        chosen.set(s, c);
        usedIds.add(c.id);
      });
      slots
        .filter((s) => !chosen.has(s))
        .forEach((s) => {
          const c = rand(CHARACTERS.filter((h) => !usedIds.has(h.id)));
          chosen.set(s, c);
          usedIds.add(c.id);
        });
      const names: Record<string, string> = {};
      chosen.forEach((c, s) => {
        names["abc"[s]] = c.name;
      });
      beat.forEach((l) => push(chosen.get(l.who)!, l.text, names));
    };

    // Phase 1: opening positions, with the table reacting between them —
    // not five monologues in a row.
    shuffle(CHARACTERS).forEach((c, i) => {
      if (c.id === ai) push(c, TOPIC_AI[t.id][c.id]);
      else {
        const balanced = HUMAN_BALANCED[t.id]?.[c.id];
        // Only tonight's decoy regularly sounds scripted; others rarely do.
        const p = c.id === decoy ? 0.8 : 0.1;
        push(c, balanced && Math.random() < p ? balanced : c.topic[t.id].human);
      }
      if (i === 1 || i === 3) react(0.85);
    });

    // Phases as conversation threads: pool lines shuffled together, some
    // prefixed as direct replies, reactions and beats woven through.
    const connectors = [
      "Wait — ",
      "No but — ",
      "Yeah, and — ",
      "Okay but — ",
      "Hmm. ",
    ];
    for (let seg = 0; seg < 4; seg++) {
      const lines: { c: Character; text: string }[] = [];
      CHARACTERS.forEach((c) =>
        selected.get(c.id)![seg].forEach((text) => lines.push({ c, text })),
      );
      shuffle(lines).forEach(({ c, text }, i) => {
        let out = text;
        const canPrefix =
          last !== null &&
          last !== c.id &&
          !text.includes("{prev}") &&
          !text.startsWith("[") &&
          !text.startsWith('"') &&
          !text.startsWith("—");
        if (canPrefix && Math.random() < 0.3) {
          const body = /^I[\s']/.test(text)
            ? text
            : text.charAt(0).toLowerCase() + text.slice(1);
          out = (c.id === ai ? "Mm. " : rand(connectors)) + body;
        }
        push(c, out);
        if (i % 4 === 2) react(0.55);
        else interject();
      });
      if (seg < 3) {
        addBeat();
        addBeat();
      } else addBeat();
    }
    return q;
  }

  function startGame() {
    const ai = rand(CHARACTERS).id;
    // Tonight's decoy: one human, chosen fresh each session, never the machine.
    const decoy = rand(CHARACTERS.filter((c) => c.id !== ai)).id;
    const t = rand(TOPICS);
    aiRef.current = ai;
    setAiId(ai);
    setDecoyId(decoy);
    setTopic(t);
    track.gameStarted(t.id);
    setTargeting(null);
    setFeedback(null);
    setTimeLeft(300);
    setTokens(4);
    setFocusId(null);
    setClues([]);
    setUsed([]);
    setAskingAbout(null);
    setAsked([]);
    setPendingEvent(null);
    setEventsDone(0);
    setAccusing(false);
    setAccusePick(null);
    setForced(false);
    setFrozen(false);
    setPaused(false);
    setResult(null);
    setMarks({ mara: null, elias: null, june: null, victor: null, ren: null });
    setLevels({ mara: 20, elias: 20, june: 20, victor: 20, ren: 20 });
    setSaveNote("");
    setUnread(0);
    nearBottomRef.current = true;
    usedQuietRef.current = new Set();
    playthroughRef.current = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    accusedPlaythroughRef.current = null;
    const q = buildQueue(ai, decoy, t);
    queueRef.current = q;
    idxRef.current = 1;
    setTranscript([q[0]]);
    setSpeaking(q[0].speaker);
    setPhase("playing");
    window.scrollTo({ top: 0 });
    if (!tutorialSeen()) openTutorial();
  }

  /* ---- clocks ---- */
  useEffect(() => {
    if (phase !== "playing" || accusing || paused) return;
    const iv = setInterval(() => setTimeLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(iv);
  }, [phase, accusing, paused]);

  useEffect(() => {
    if (phase !== "playing" || accusing || pendingEvent || frozen || paused)
      return;
    // Conversational pacing: short reactions land fast, long lines breathe.
    const upcoming = queueRef.current[idxRef.current];
    const len = upcoming ? upcoming.text.length : 60;
    const delay =
      len < 35
        ? 1700 + Math.random() * 900
        : len < 80
          ? 2900 + Math.random() * 1300
          : 4400 + Math.random() * 1600;
    const to = setTimeout(() => {
      let next: Line | null = null;
      if (idxRef.current < queueRef.current.length) {
        next = queueRef.current[idxRef.current++];
      } else {
        // Pool exhausted: a character goes quiet rather than repeating a line.
        const options = shuffle(CHARACTERS).flatMap((c) =>
          QUIET[c.id]
            .filter((text) => !usedQuietRef.current.has(text))
            .map((text) => ({ c, text })),
        );
        if (options.length > 0) {
          const { c, text } = options[0];
          usedQuietRef.current.add(text);
          next = { id: ++lineIdRef.current, speaker: c.id, text };
        }
      }
      if (!next) {
        setSpeaking(null);
        return;
      }
      setSpeaking(next.speaker);
      setTranscript((prev) => [...prev, next as Line]);
      // Never auto-scroll: only count what arrived while the player reads above.
      if (!nearBottomRef.current) setUnread((u) => u + 1);
    }, delay);
    return () => clearTimeout(to);
  }, [phase, accusing, pendingEvent, transcript.length, frozen, paused]);

  // Esc exits targeting mode.
  useEffect(() => {
    if (!targeting) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTargeting(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [targeting]);

  // Esc closes the how-to-play guide (same as SKIP).
  useEffect(() => {
    if (tutorial === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeTutorial();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tutorial]);

  // The question menu: Esc closes it, and it scrolls into view when it opens
  // (on a phone the portraits sit well above the actions).
  useEffect(() => {
    if (!askingAbout) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAskingAbout(null);
    };
    window.addEventListener("keydown", onKey);
    const to = setTimeout(
      () =>
        document
          .getElementById("question-menu")
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      60,
    );
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(to);
    };
  }, [askingAbout]);

  // Brief feedback after a probe is spent.
  useEffect(() => {
    if (!feedback) return;
    const to = setTimeout(() => setFeedback(null), 2600);
    return () => clearTimeout(to);
  }, [feedback]);

  function onFeedScroll() {
    const el = feedRef.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 90;
    nearBottomRef.current = near;
    if (near) setUnread(0);
  }
  function scrollFeedToBottom() {
    const el = feedRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    nearBottomRef.current = true;
    setUnread(0);
  }

  useEffect(() => {
    if (phase !== "playing" || paused) return;
    const elapsed = 300 - timeLeft;
    if (!frozen && !pendingEvent && eventsDone === 0 && elapsed >= 60) {
      setPendingEvent({ kind: "hiding", target: rand(CHARACTERS).id });
    } else if (!frozen && !pendingEvent && eventsDone === 1 && elapsed >= 150) {
      setPendingEvent({ kind: "letter", target: rand(CHARACTERS).id });
    }
    if (timeLeft === 0 && !frozen) {
      // Time up: freeze the room. Chat stops, actions die, but the player
      // may step out of the modal and review everything before accusing.
      setFrozen(true);
      setForced(true);
      setTargeting(null);
      setSpeaking(null);
      setAccusing(true);
    }
  }, [timeLeft, phase, pendingEvent, eventsDone, accusing, frozen, paused]);

  useEffect(() => {
    if (!pendingEvent || paused || accusing) return;
    const eventCard = eventCardRef.current;
    if (!eventCard) return;
    eventCard.scrollIntoView({ behavior: "smooth", block: "center" });
    eventCard.focus({ preventScroll: true });
  }, [pendingEvent, paused, accusing]);

  /* ---- actions ---- */
  function addClue(
    title: string,
    body: string,
    note: string,
    observations: { characterId: CharId; text: string; source: ClueSource }[],
  ) {
    const id = ++clueIdRef.current;
    setNewClueId(id);
    setClues((prev) => [
      {
        id,
        title,
        body,
        note,
        observations,
        pinned: false,
      },
      ...prev,
    ]);
  }
  // A clue the player just caused (probe / LOOK) scrolls into view and
  // flashes. Chat never does this - reading history stays undisturbed.
  useEffect(() => {
    if (newClueId === null) return;
    const el = document.getElementById(`clue-${newClueId}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    const to = setTimeout(() => setNewClueId(null), 2600);
    return () => clearTimeout(to);
  }, [newClueId, clues]);

  function spend(key: string, label: string, seconds = 30): boolean {
    if (frozen || paused || tokens <= 0 || used.includes(key)) return false;
    setTokens((t) => t - 1);
    setUsed((u) => [...u, key]);
    if (seconds > 0) setTimeLeft((s) => Math.max(0, s - seconds));
    setFeedback({
      id: Date.now(),
      text: `${label} — 1 token spent${seconds > 0 ? ` · −${seconds} seconds` : ""} · clue filed below`,
    });
    return true;
  }
  function openTutorial() {
    setPaused(true);
    setTutorial(0);
  }
  function closeTutorial() {
    markTutorialSeen();
    setTutorial(null);
    setPaused(false);
  }
  // Picks a random index in [0, count). Coffee / phone / startle each have 3
  // human lines per character, but the "taken aside" probe has one line per
  // entry in QUESTIONS, so it must be allowed to reach all of them.
  const variant = (count = 3) => Math.floor(Math.random() * count);

  // Every probe result also records where it came from, so the debrief can
  // tell the player what each clue really was.
  const probeResult = (
    c: Character,
    kind: ProbeKind,
    v: number,
  ): { text: string; source: ClueSource } => {
    const humanLines = c[`${kind}Human` as const];
    const humanText = humanLines[v % humanLines.length];
    if (c.id === aiId) {
      // The machine sometimes passes: an ordinary human answer, nothing to catch.
      if (Math.random() < AI_PASS_CHANCE)
        return { text: humanText, source: "ai-passed" };
      if (kind === "personal") {
        // One AI answer per question, same order as QUESTIONS.
        const answers = AI_PROBES[c.id].personal;
        return { text: answers[v % answers.length], source: "ai-tell" };
      }
      return { text: rand(AI_PROBES[c.id][kind]), source: "ai-tell" };
    }
    // Suspicious-looking humans answer the question that was actually asked.
    const suspiciousPersonal = () => {
      const answers = DECOY[c.id].personal;
      return answers[v % answers.length];
    };
    // Tonight's decoy probes suspicious; other humans only occasionally do.
    if (c.id === decoyId && Math.random() < 0.85)
      return {
        text:
          kind === "personal" ? suspiciousPersonal() : DECOY[c.id].probe[kind],
        source: "decoy",
      };
    const alt = HUMAN_ALT[c.id]?.[kind];
    if (alt && Math.random() < 0.25)
      return {
        text: kind === "personal" ? suspiciousPersonal() : alt,
        source: "human-odd",
      };
    return { text: humanText, source: "human" };
  };
  function doCoffee() {
    if (!spend("coffee:all", "Coffee served to everyone")) return;
    track.probeUsed("coffee", "all", tokens - 1);
    const coffeeSound = new Audio(coffeePourSoundUrl);
    coffeeSound.volume = 0.8;
    void coffeeSound.play().catch(() => {
      // Browsers can reject playback if the interaction is not recognized.
    });
    setFocusId(null);
    setTargeting(null);
    const v = variant();
    const observations = CHARACTERS.map((c) => ({
      characterId: c.id,
      ...probeResult(c, "coffee", v),
    }));
    const body = observations
      .map(
        (observation) =>
          `${byId(observation.characterId).name} — ${observation.text}`,
      )
      .join("\n");
    addClue(
      "PROBE — Coffee, for everyone",
      body,
      "Observer note: one probe proves nothing now. Note who claimed what — and whether it matches what they claim elsewhere.",
      observations,
    );
  }
  function doStartle() {
    if (!spend("startle:all", "Glass dropped")) return;
    track.probeUsed("glass", "all", tokens - 1);
    const glassSound = new Audio(GLASS_BREAK_SOUND_URL);
    glassSound.volume = 0.8;
    void glassSound.play().catch(() => {
      // Browsers can reject playback if the interaction is not recognized.
    });
    setShattering(true);
    window.setTimeout(() => setShattering(false), 1400);
    setFocusId(null);
    setTargeting(null);
    const v = variant();
    const observations = CHARACTERS.map((c) => ({
      characterId: c.id,
      ...probeResult(c, "startle", v),
    }));
    const body = observations
      .map(
        (observation) =>
          `${byId(observation.characterId).name} — ${observation.text}`,
      )
      .join("\n");
    addClue(
      "PROBE — A glass, dropped",
      body,
      "Observer note: bodies react, but so do trained performers — and some humans barely react at all. File it; don't convict on it.",
      observations,
    );
  }
  function doAside(target: CharId, v: number) {
    if (!spend(`aside:${target}`, `${byId(target).name} taken aside`)) return;
    track.probeUsed("aside", target, tokens - 1, v);
    setFocusId(null);
    setTargeting(null);
    setAskingAbout(null);
    setAsked((prev) => [...prev, { target, question: v }]);
    const c = byId(target);
    const answer = probeResult(c, "personal", v);
    const observation = `You ask: “${QUESTIONS[v]}”\n\n${c.name}: ${answer.text}`;
    addClue(
      `PROBE — ${c.name}, taken aside`,
      observation,
      "Observer note: names, dates, places. Write them down. A real life connects to itself; a cover story only resembles one.",
      [{ characterId: c.id, text: observation, source: answer.source }],
    );
  }
  // The observer rules out one person as human: costs a token, no time. The
  // pick is never the machine (see hints.ts), and it is marked CLEAR for you.
  function doHint() {
    const hinted = used
      .filter((k) => k.startsWith("hint:"))
      .map((k) => k.slice("hint:".length) as CharId);
    if (hinted.length >= MAX_HINTS) return;
    const target = pickHintTarget(
      CHARACTERS.map((c) => c.id),
      aiId,
      marks,
      hinted,
    );
    if (!target) return;
    if (!spend(`hint:${target}`, "Observer hint", 0)) return;
    track.probeUsed("hint", target, tokens - 1);
    setFocusId(null);
    setTargeting(null);
    setAskingAbout(null);
    setMarks((prev) => ({ ...prev, [target]: "clear" }));
    const c = byId(target);
    const text = `The observer checks the file and tells you quietly: ${c.name} is human. Whatever they did tonight, they are not the machine.`;
    addClue(
      `HINT — The observer rules out ${c.name}`,
      text,
      "Observer note: one fewer person to suspect. It does not say who the machine is, and it cost you a token.",
      [{ characterId: c.id, text, source: "hint" }],
    );
  }
  function doPhone(target: CharId) {
    if (!spend(`phone:${target}`, `${byId(target).name}'s phone checked`))
      return;
    track.probeUsed("phone", target, tokens - 1);
    setFocusId(null);
    setTargeting(null);
    const c = byId(target);
    const v = variant();
    const answer = probeResult(c, "phone", v);
    const observation = answer.text;
    addClue(
      `PROBE — ${c.name}'s phone`,
      observation,
      "Observer note: compare it against what they told you. The inconsistency, if there is one, will be small and specific.",
      [{ characterId: c.id, text: observation, source: answer.source }],
    );
  }
  /* Targeted actions are generic: click -> targeting mode -> click a
     portrait -> execute -> targeting/focus cleared immediately. No name
     from a previous action or portrait click ever carries into a label. */
  function onTargetedAction(kind: "aside" | "phone") {
    if (frozen || paused) return; // session ended or paused — no actions
    setAskingAbout(null);
    if (targeting === kind) {
      setTargeting(null);
      setFocusId(null);
      return;
    }
    const actionSound = new Audio(
      kind === "phone" ? checkPhoneSoundUrl : takeAsideSoundUrl,
    );
    actionSound.volume = 0.8;
    void actionSound.play().catch(() => {
      // Browsers can reject playback if the interaction is not recognized.
    });
    setFocusId(null);
    setTargeting(kind);
    // Bring the glowing portraits into view — on a phone the actions sit
    // well below them.
    setTimeout(
      () =>
        document
          .getElementById("targeting-banner")
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      60,
    );
  }
  function onPortraitClick(id: CharId) {
    if (paused) return;
    if (targeting) {
      if (used.includes(`${targeting}:${id}`)) return; // already probed: pick another
      const kind = targeting;
      setTargeting(null);
      if (kind === "aside") setAskingAbout(id); // choose the question next
      else doPhone(id);
      return;
    }
    // Outside targeting: portrait click is suspicion/focus marking only.
    setFocusId(focusId === id ? null : id);
  }
  function resolveEvent(accept: boolean) {
    if (!pendingEvent || frozen || paused) return;
    const c = byId(pendingEvent.target);
    if (accept) {
      track.disturbClicked(c.id);
      const kind = pendingEvent.kind;
      const humanText = kind === "hiding" ? c.hidingHuman : c.letterHuman;
      const alt = HUMAN_ALT[c.id]?.[kind];
      let text: string;
      let source: ClueSource;
      if (c.id === aiId) {
        // Like probes, the machine sometimes passes: nothing to catch.
        if (Math.random() < AI_PASS_CHANCE) {
          text = humanText;
          source = "ai-passed";
        } else {
          text = AI_PROBES[c.id][kind];
          source = "ai-tell";
        }
      } else if (c.id === decoyId && Math.random() < 0.85) {
        text = DECOY[c.id][kind];
        source = "decoy";
      } else if (alt && Math.random() < 0.25) {
        text = alt;
        source = "human-odd";
      } else {
        text = humanText;
        source = "human";
      }
      if (pendingEvent.kind === "hiding") {
        addClue(
          `EVENT — Under the table: ${c.name}`,
          text,
          "Observer note: everyone here is hiding something. Ask whether the details agree with the rest of their story.",
          [{ characterId: c.id, text, source }],
        );
      } else {
        addClue(
          `EVENT — A letter for ${c.name}`,
          text,
          "Observer note: senders, signatures, postmarks. Real lives leave matching paperwork. Usually.",
          [{ characterId: c.id, text, source }],
        );
      }
    }
    setEventsDone((n) => n + 1);
    setPendingEvent(null);
  }

  function accuse() {
    if (!accusePick || paused) return;
    if (!playthroughRef.current) {
      playthroughRef.current = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    }
    // The verdict is final once given — a second click changes and saves nothing.
    if (accusedPlaythroughRef.current === playthroughRef.current) return;
    accusedPlaythroughRef.current = playthroughRef.current;
    const correct = accusePick === aiId;
    track.accused({
      character: accusePick,
      aiCharacter: aiId,
      topic: topic.id,
      timeLeft,
      probesUsed: used.length,
    });
    const score = correct
      ? 500 + timeLeft * 2 + tokens * 100 + clues.length * 25
      : 100 + clues.length * 25;
    if (correct) {
      const wonSound = new Audio(gameWonSoundUrl);
      wonSound.volume = 0.8;
      void wonSound.play().catch(() => {
        // Browsers can reject playback if the interaction is not recognized.
      });
    } else {
      const lostSound = new Audio(gameLostSoundUrl);
      lostSound.volume = 0.8;
      void lostSound.play().catch(() => {
        // Browsers can reject playback if the interaction is not recognized.
      });
    }
    setResult({ accused: accusePick, correct, score });
    setAccusing(false);
    setPhase("ended");
    window.scrollTo({ top: 0 });
    saveSession(
      {
        result: correct ? "identified" : "wrong",
        aiName: byId(aiId).name,
        accusedName: byId(accusePick).name,
        topic: topic.title,
        score,
        timeLeft,
        tokensLeft: tokens,
        hints: used.filter((k) => k.startsWith("hint:")).length,
        clues: clues.length,
        realTells: clues.filter((cl) =>
          cl.observations.some((o) => o.source === "ai-tell"),
        ).length,
        aiPassed: clues.filter((cl) =>
          cl.observations.some((o) => o.source === "ai-passed"),
        ).length,
        redHerrings: clues.filter((cl) =>
          cl.observations.some((o) => o.source === "decoy"),
        ).length,
        at: new Date().toISOString(),
      },
      playthroughRef.current,
    );
  }

  const focus = focusId ? byId(focusId) : null;
  const tutorialStep = tutorial !== null ? TUTORIAL_STEPS[tutorial] : null;
  const notesCharacter = byId(notesCharacterId);
  const notesClues = clues.filter((clue) =>
    clue.observations.some(
      (observation) => observation.characterId === notesCharacterId,
    ),
  );
  const answerAnalysis = (line: Line, index: number) => {
    const text = line.text.toLowerCase();
    const words = text
      .replace(/[^a-z0-9çğıöşü\s'-]/gi, " ")
      .split(/\s+/)
      .filter((word) => word.length > 3);
    const uniqueWords = new Set(words);
    const previous = transcript[index - 1];
    const previousWords = new Set(
      (previous?.text.toLowerCase().match(/[a-z0-9çğıöşü'-]{4,}/gi) ?? [])
    );
    let overlap = 0;
    uniqueWords.forEach((word) => {
      if (previousWords.has(word)) overlap++;
    });
    const mirroring =
      uniqueWords.size === 0
        ? 0
        : Math.min(100, Math.round((overlap / uniqueWords.size) * 170));

    const numberMatches = line.text.match(/\b\d+(?:[.:,%]\d+)?\b/g)?.length ?? 0;
    const formalPhrases =
      (/\b(it is worth considering|ultimately|building on|each (?:side|perspective)|a thoughtful approach|depends on context)\b/i.test(
        line.text,
      ) ? 38 : 0);
    const listMarkers =
      (line.text.match(/[,;:]/g)?.length ?? 0) +
      (line.text.match(/[()]/g)?.length ?? 0);
    const aiAdjusted =
      line.speaker === aiId ? 24 : line.speaker === decoyId ? 8 : 3;
    const overPrecise = Math.min(
      100,
      Math.max(
        0,
        aiAdjusted +
          Math.min(34, numberMatches * 10) +
          formalPhrases +
          Math.min(18, listMarkers * 4),
      ),
    );

    return {
      mirroring: Math.max(0, Math.min(100, mirroring + (line.speaker === aiId ? 8 : 0))),
      overPrecise,
    };
  };
  const characterAnswers = transcript
    .map((line, index) => ({ line, index, analysis: answerAnalysis(line, index) }))
    .filter(({ line }) => line.speaker === notesCharacterId);
  const aggregateAnswerAnalysis =
    characterAnswers.length === 0
      ? { mirroring: 0, overPrecise: 0 }
      : {
          mirroring: Math.round(
            characterAnswers.reduce(
              (total, answer) => total + answer.analysis.mirroring,
              0,
            ) / characterAnswers.length,
          ),
          overPrecise: Math.round(
            characterAnswers.reduce(
              (total, answer) => total + answer.analysis.overPrecise,
              0,
            ) / characterAnswers.length,
          ),
        };

  /* ============================== SHARED UI ============================== */
  // Number sessions chronologically (Session 01 = the first ever played),
  // then display newest first so the numbers count down the list.
  const numberedSessions = sessions
    .map((s, i) => ({ s, i }))
    .sort((a, b) => sessionTimestamp(a.s) - sessionTimestamp(b.s) || a.i - b.i)
    .map((entry, idx) => ({ ...entry, number: idx + 1 }));
  const archiveRows = [...numberedSessions].reverse();
  const identifiedCount = sessions.filter(
    (s) => s.value.result === "identified",
  ).length;
  const accuracy = sessions.length
    ? Math.round((identifiedCount / sessions.length) * 100)
    : 0;

  const archive = (
    <div className="border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
      <p className="text-xs tracking-[0.25em] text-[var(--amber)]">
        HALCYON ARCHIVE — PRIOR SESSIONS
      </p>
      {!archiveNote && sessions.length > 0 && (
        <p className="mt-1.5 text-[13px] text-[var(--muted)]">
          {sessions.length} session{sessions.length === 1 ? "" : "s"} ·{" "}
          {identifiedCount} identified · {accuracy}% accuracy
        </p>
      )}
      {archiveNote && (
        <p className="mt-2 text-sm text-[var(--muted)]">{archiveNote}</p>
      )}
      {!archiveNote && sessions.length === 0 && (
        <p className="mt-2 text-sm text-[var(--muted)]">
          No prior sessions on file. You are the first subject.
        </p>
      )}
      <ul className="mt-1 text-sm text-[var(--muted)]">
        {archiveRows.slice(0, 6).map(({ s, number }) => (
          <li
            key={s.id}
            className="border-t border-[var(--line)]/70 py-2 [overflow-wrap:anywhere]"
          >
            <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="tracking-[0.2em] text-[var(--ink)]">
                SESSION {String(number).padStart(2, "0")}
              </span>
              <span className="text-[var(--faint)]">
                {formatSessionWhen(s)}
              </span>
              <span
                className={`ml-auto tracking-[0.15em] ${s.value.result === "identified" ? "text-[var(--amber)]" : "text-[var(--red)]"}`}
              >
                {s.value.result === "identified" ? "IDENTIFIED" : "WRONG"}
              </span>
              <span className="text-[var(--ink)]/85">
                {s.value.score ?? 0} pts
              </span>
            </span>
            <span className="mt-0.5 block leading-relaxed">
              accused {s.value.accusedName ?? "—"} · machine was{" "}
              {s.value.aiName ?? "—"} · topic: {shortTopic(s.value.topic)}
            </span>
          </li>
        ))}
      </ul>
      {archiveRows.length > 6 && (
        <p className="border-t border-[var(--line)]/70 pt-2 text-xs italic text-[var(--faint)]">
          + {archiveRows.length - 6} earlier session
          {archiveRows.length - 6 === 1 ? "" : "s"} in the file, not shown.
        </p>
      )}
    </div>
  );

  /* ============================== RENDER ============================== */
  return (
    <div
      data-safe-area-inset-root="true"
      className={`grain min-h-screen ${shattering ? "room-shake" : ""} overflow-x-clip bg-[var(--bg)] text-[var(--ink)]`}
      style={{
        boxSizing: "border-box",
        paddingTop: "var(--safe-area-inset-top)",
      }}
    >
      <ButtonClickSound />
      <TranscriptNotificationSound transcript={transcript} />
      <BackgroundMusic />

      <style>{`
        @keyframes roomShake{0%,100%{transform:translate(0,0)}15%{transform:translate(-6px,2px)}30%{transform:translate(5px,-3px)}45%{transform:translate(-4px,-2px)}60%{transform:translate(3px,2px)}75%{transform:translate(-2px,1px)}}
        .room-shake{animation:roomShake .45s ease-in-out}
        @keyframes shatterFlash{0%{opacity:.55}100%{opacity:0}}
        .shatter-flash{background:radial-gradient(circle at 50% 78%,rgba(255,240,200,.9),transparent 55%);animation:shatterFlash .5s ease-out forwards}
        @keyframes cracksIn{0%{opacity:0}12%{opacity:1}70%{opacity:.9}100%{opacity:0}}
        .shatter-cracks{animation:cracksIn 1.4s ease-out forwards}
        @keyframes shardFly{0%{opacity:1;transform:translate(0,0) rotate(0deg)}100%{opacity:0;transform:translate(var(--dx),46vh) rotate(var(--rot))}}
        .shard{position:absolute;background:linear-gradient(135deg,rgba(232,221,201,.95),rgba(217,154,61,.35));clip-path:polygon(50% 0,100% 100%,0 82%);animation:shardFly 1.15s cubic-bezier(.2,.7,.3,1) forwards}
      `}</style>
      {shattering && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
          <div className="shatter-flash absolute inset-0" />
          <svg className="shatter-cracks absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {["M50 78 L38 52 L30 30","M50 78 L47 48 L52 22","M50 78 L63 55 L76 38","M50 78 L28 66 L12 62","M50 78 L72 70 L90 74","M50 78 L42 88 L36 100","M50 78 L60 90 L68 100","M38 52 L47 48 L63 55","M30 30 L52 22 L76 38"].map((d) => (
              <path key={d} d={d} fill="none" stroke="rgba(232,221,201,.85)" strokeWidth="0.35" />
            ))}
            <circle cx="50" cy="78" r="2.2" fill="none" stroke="rgba(217,154,61,.9)" strokeWidth="0.4" />
          </svg>
          {Array.from({ length: 26 }).map((_, i) => {
            const shardStyle = {
              left: 42 + ((i * 37) % 18) + "%",
              top: "76%",
              width: 3 + (i % 4) * 2,
              height: 6 + (i % 5) * 3,
              "--dx": ((i * 53) % 41) - 20 + "vw",
              "--rot": ((i * 97) % 540) - 270 + "deg",
              animationDelay: (i % 6) * 28 + "ms",
            } as CSSProperties;
            return <span key={i} className="shard" style={shardStyle} />;
          })}
        </div>
      )}

      {phase === "intro" && (
        <main className="relative">
          <div className="relative min-h-[92svh] flex flex-col">
            <img
              src={roomImg}
              alt="An empty interrogation room with a round table under a single lamp"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div className="absolute inset-0 blinds" />
            <div className="absolute inset-0 vignette" />
            <div className="relative flex-1 flex flex-col items-center justify-center text-center px-5 py-16">
              <p className="text-[11px] sm:text-xs tracking-[0.4em] text-[var(--amber)] flex items-center gap-2">
                <span className="rec-dot inline-block h-2 w-2 rounded-full bg-[var(--red)]" />
                HALCYON SOCIAL SYSTEMS — SESSION 07 — RECORDING
              </p>
              <h1 className="font-display flicker mt-5 text-[clamp(2.6rem,9vw,6rem)] font-black leading-[0.95] tracking-wide">
                THE FIFTH
                <br />
                CHAIR
              </h1>
              <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink)]/90">
                Five people around a table. One of them is not a person. Halcyon
                built a machine that can sit in a room, hold a conversation, and
                pass — and they want to know whether your brain can tell. You
                have five minutes.
              </p>
              <button
                type="button"
                onClick={startGame}
                className="mt-9 border border-[var(--amber)] bg-black/60 px-8 py-4 text-sm tracking-[0.3em] text-[var(--amber)] hover:bg-[var(--amber)] hover:text-black transition-colors"
              >
                ENTER THE ROOM
              </button>
              <div className="mt-10 grid max-w-2xl grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] text-left">
                {[
                  [
                    "01 — OBSERVE",
                    "They debate a topic. Humans contradict themselves. Something at the table won't.",
                  ],
                  [
                    "02 — PROBE",
                    "4 tokens: coffee, a private question, a phone, a dropped glass, or a hint. Probes cost 30 seconds too.",
                  ],
                  [
                    "03 — ACCUSE",
                    "Name the machine before time runs out. Accuse a human, and live with what that says.",
                  ],
                ].map(([h, b]) => (
                  <div key={h} className="bg-black/70 px-4 py-3">
                    <p className="text-xs tracking-[0.25em] text-[var(--amber)]">
                      {h}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                      {b}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-3xl space-y-4 px-4 pb-14 pt-6">
            <div className="flex flex-wrap justify-center gap-3">
              {CHARACTERS.map((c) => (
                <figure key={c.id} className="w-[104px] sm:w-[128px]">
                  <img
                    src={c.img}
                    alt={c.name}
                    className="h-[128px] sm:h-[156px] w-full object-cover grayscale-[35%] border border-[var(--line)]"
                  />
                  <figcaption className="mt-1 text-center text-xs text-[var(--muted)]">
                    <span className="text-[var(--ink)] tracking-widest">
                      {c.name.toUpperCase()}
                    </span>
                    <br />
                    {c.role}
                  </figcaption>
                </figure>
              ))}
            </div>
            <CaseFile />
            {archive}
          </div>
        </main>
      )}

      {phase === "playing" && (
        <main className="lamp">
          <header
            data-safe-area-sticky-top
            className="sticky z-40 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur"
            style={{ top: "var(--safe-area-inset-top)" }}
          >
            <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2.5">
              <span className="flex items-center gap-2 text-[11px] tracking-[0.3em] text-[var(--muted)]">
                <span className="rec-dot inline-block h-2 w-2 rounded-full bg-[var(--red)]" />{" "}
                {paused
                  ? "PAUSED · SESSION 07"
                  : frozen
                    ? "FROZEN · SESSION 07"
                    : "REC · SESSION 07"}
              </span>
              <span
                className={`ml-auto flex items-center gap-2 font-display text-2xl font-bold ${timeLeft <= 60 ? "text-[var(--red)]" : "text-[var(--amber)]"}`}
              >
                <Clock size={18} /> {fmt(timeLeft)}
              </span>
              <span className="text-xs tracking-[0.2em] text-[var(--muted)]">
                PROBE TOKENS{" "}
                <span className="text-[var(--amber)] text-base">
                  {"●".repeat(tokens)}
                  {"○".repeat(4 - tokens)}
                </span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setTargeting(null);
                  setFocusId(null);
                  setAccusePick(null);
                  setAccusing(true);
                }}
                className="border border-[var(--red)] px-3 py-1.5 text-[11px] tracking-[0.25em] text-[var(--red)] hover:bg-[var(--red)] hover:text-white transition-colors"
              >
                MAKE THE ACCUSATION
              </button>
              <button
                type="button"
                disabled={frozen || accusing}
                onClick={openTutorial}
                className="flex items-center gap-2 border border-[var(--amber-dim)] px-3 py-1.5 text-[11px] tracking-[0.25em] text-[var(--amber)] hover:border-[var(--amber)] hover:bg-[var(--amber)] hover:text-black transition-colors disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CircleHelp size={14} /> HOW TO PLAY
              </button>
              <button
                type="button"
                disabled={frozen || accusing}
                onClick={() => setPaused(true)}
                className="flex items-center gap-2 border border-[var(--amber-dim)] px-3 py-1.5 text-[11px] tracking-[0.25em] text-[var(--amber)] hover:border-[var(--amber)] hover:bg-[var(--amber)] hover:text-black transition-colors disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Pause size={14} /> PAUSE
              </button>
            </div>
          </header>

          <div className="mx-auto max-w-6xl px-4 pb-16">
            <p className="pt-5 text-[11px] tracking-[0.35em] text-[var(--faint)]">
              TONIGHT'S TOPIC
            </p>
            <h1 className="font-display mt-1 text-[clamp(1.4rem,4.5vw,2.4rem)] font-bold italic leading-tight">
              “{topic.title}”
            </h1>

            {/* frozen review banner — persistent while the session is ended */}
            {frozen && (
              <div className="fade-up mt-5 border border-[var(--red)] bg-[var(--surface2)] px-4 py-4">
                <p className="flex items-center gap-2 text-xs tracking-[0.3em] text-[var(--red)]">
                  <Clock size={14} /> TIME'S UP — THE ROOM IS FROZEN
                </p>
                <p className="font-display mt-2 text-xl italic sm:text-2xl">
                  Review everything. They are waiting.
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                  The chat has stopped and every probe is dead. Scroll the
                  transcript, re-read the clues, check your marks — then accuse
                  when you're ready. Nothing here can be spent twice.
                </p>
                <button
                  type="button"
                  onClick={() => setAccusing(true)}
                  className="mt-3 border border-[var(--red)] bg-[var(--red)] px-5 py-3 text-xs tracking-[0.3em] text-white hover:bg-[#a3241b] transition-colors"
                >
                  MAKE THE ACCUSATION
                </button>
              </div>
            )}

            {/* targeting banner */}
            {targeting && (
              <div
                id="targeting-banner"
                className="fade-up mt-6 flex flex-wrap items-center gap-3 border border-[var(--amber)] bg-[var(--surface2)] px-4 py-3"
              >
                <Crosshair size={16} className="shrink-0 text-[var(--amber)]" />
                <p className="font-display text-lg italic sm:text-xl">
                  {targeting === "aside"
                    ? "Who do you take aside?"
                    : "Whose phone do you check?"}
                </p>
                <span className="text-xs text-[var(--muted)]">
                  {targeting === "aside"
                    ? "Tap a glowing portrait, then choose your question. 1 token · −30 seconds."
                    : "Tap a glowing portrait — it happens immediately. 1 token · −30 seconds."}
                </span>
                <button
                  type="button"
                  onClick={() => setTargeting(null)}
                  className="ml-auto border border-[var(--line)] px-3 py-1.5 text-[11px] tracking-[0.25em] text-[var(--muted)] hover:border-[var(--amber)] hover:text-[var(--amber)] transition-colors"
                >
                  CANCEL
                </button>
              </div>
            )}

            {/* question menu: opens after choosing who to take aside */}
            {askingAbout && !frozen && !accusing && (
              <div
                id="question-menu"
                className="fade-up mt-6 border border-[var(--amber)] bg-[var(--surface2)] px-4 py-4"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <Crosshair
                    size={16}
                    className="shrink-0 text-[var(--amber)]"
                  />
                  <p className="font-display text-lg italic sm:text-xl">
                    What do you ask {byId(askingAbout).name}?
                  </p>
                  <span className="text-xs text-[var(--muted)]">
                    Pick one question. 1 token · −30 seconds.
                  </span>
                  <button
                    type="button"
                    onClick={() => setAskingAbout(null)}
                    className="ml-auto border border-[var(--line)] px-3 py-1.5 text-[11px] tracking-[0.25em] text-[var(--muted)] hover:border-[var(--amber)] hover:text-[var(--amber)] transition-colors"
                  >
                    CANCEL
                  </button>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {QUESTIONS.map((question, i) => {
                    const askedTo = asked
                      .filter((a) => a.question === i)
                      .map((a) => byId(a.target).name);
                    return (
                      <button
                        key={question}
                        type="button"
                        onClick={() => doAside(askingAbout, i)}
                        className="border border-[var(--line)] bg-black/30 px-3 py-2.5 text-left text-sm leading-snug text-[var(--ink)] transition-colors hover:border-[var(--amber)]"
                      >
                        {question}
                        {askedTo.length > 0 && (
                          <span className="mt-1 block text-[11px] tracking-wide text-[var(--faint)]">
                            Already asked: {askedTo.join(", ")}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* portraits */}
            <div
              id="chair-portraits"
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
            >
              {CHARACTERS.map((c, i) => {
                const isSpeaking = speaking === c.id;
                const isSel = focusId === c.id;
                const targetable =
                  targeting !== null && !used.includes(`${targeting}:${c.id}`);
                const alreadyProbed =
                  targeting !== null && used.includes(`${targeting}:${c.id}`);
                return (
                  <div
                    key={c.id}
                    className={`${i === 4 ? "col-span-2 sm:col-span-1" : ""} border bg-[var(--surface)] transition-all ${targetable ? "target-pulse border-[var(--amber)]" : isSel ? "border-[var(--amber)]" : "border-[var(--line)]"} ${isSpeaking && !targetable ? "speaking-glow" : ""} ${alreadyProbed ? "opacity-55" : ""}`}
                    style={{
                      transform: `translateY(${[10, 0, 14, 0, 10][i]}px)`,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onPortraitClick(c.id)}
                      className="block w-full text-left"
                      aria-label={
                        targetable
                          ? `${targeting === "aside" ? "Take" : "Check the phone of"} ${c.name}`
                          : `Focus on ${c.name} for suspicion marking`
                      }
                    >
                      <span className="relative block">
                        <img
                          src={c.img}
                          alt={c.name}
                          className={`h-36 sm:h-44 w-full object-cover ${isSpeaking || targetable ? "" : "grayscale-[45%] brightness-[0.72]"}`}
                        />
                        {targetable && (
                          <span className="absolute bottom-1 left-1 bg-[var(--amber)] px-1.5 py-0.5 text-[10px] font-bold tracking-[0.25em] text-black">
                            CHOOSE {c.name.toUpperCase()}
                          </span>
                        )}
                        {alreadyProbed && (
                          <span className="absolute bottom-1 left-1 bg-black/80 px-1.5 py-0.5 text-[10px] tracking-[0.25em] text-[var(--muted)]">
                            ALREADY DONE
                          </span>
                        )}
                        {isSpeaking && !targetable && (
                          <span className="absolute bottom-1 left-1 bg-black/75 px-1.5 py-0.5 text-[10px] tracking-[0.25em] text-[var(--amber)]">
                            SPEAKING
                          </span>
                        )}
                        {marks[c.id] && (
                          <span
                            className={`absolute right-1 top-1 px-1.5 py-0.5 text-[10px] tracking-[0.2em] ${marks[c.id] === "suspect" ? "bg-[var(--red)] text-white" : marks[c.id] === "clear" ? "bg-black/75 text-emerald-200/80" : "bg-black/75 text-[var(--muted)]"}`}
                          >
                            {marks[c.id]!.toUpperCase()}
                          </span>
                        )}
                      </span>
                      <span className="block px-2.5 pt-2">
                        <span className="font-display text-lg font-bold tracking-wide">
                          {c.name}
                        </span>
                        <span className="block text-[11px] text-[var(--muted)]">
                          {c.role}
                        </span>
                      </span>
                    </button>
                    <div className="px-2.5 pb-2.5 pt-1">
                      <div className="flex gap-1">
                        {(["suspect", "unsure", "clear"] as Mark[]).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() =>
                              setMarks((prev) => ({
                                ...prev,
                                [c.id]: prev[c.id] === m ? null : m,
                              }))
                            }
                            className={`flex-1 border px-1 py-1 text-[10px] tracking-wider transition-colors ${marks[c.id] === m ? (m === "suspect" ? "border-[var(--red)] bg-[var(--red)] text-white" : "border-[var(--amber)] bg-[var(--amber)] text-black") : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--amber-dim)]"}`}
                          >
                            {m.toUpperCase()}
                          </button>
                        ))}
                      </div>
                      <label className="mt-2 flex items-center gap-2 text-[10px] tracking-wider text-[var(--faint)]">
                        SUSPICION {levels[c.id]}%
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={levels[c.id]}
                          aria-label={`Suspicion level for ${c.name}`}
                          onChange={(e) =>
                            setLevels((prev) => ({
                              ...prev,
                              [c.id]: Number(e.target.value),
                            }))
                          }
                          className="min-w-0 flex-1"
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-5 text-xs text-[var(--faint)]">
              {targeting ? (
                <span className="text-[var(--amber)]">
                  {targeting === "aside"
                    ? "Who do you take aside?"
                    : "Whose phone?"}{" "}
                  Tap a portrait above, or Cancel / Esc to back out.
                </span>
              ) : focus ? (
                <>
                  Focus (suspicion only):{" "}
                  <span className="text-[var(--amber)]">{focus.name}</span> —{" "}
                  {focus.trait}
                </>
              ) : (
                "Tap a portrait to focus on them for suspicion marking, or press a probe action and choose who it lands on."
              )}
            </p>

            {/* event */}
            {pendingEvent && (
              <div
                ref={eventCardRef}
                tabIndex={-1}
                role="region"
                aria-label="New room event"
                className="fade-up mt-5 border border-[var(--amber)] bg-[var(--surface2)] px-4 py-4 focus:outline focus:outline-2 focus:outline-[var(--amber)]"
              >
                <p className="flex items-center gap-2 text-xs tracking-[0.3em] text-[var(--amber)]">
                  {pendingEvent.kind === "hiding" ? (
                    <Hand size={14} />
                  ) : (
                    <Mail size={14} />
                  )}
                  SOMETHING SHIFTS IN THE ROOM
                </p>
                <p className="font-display mt-2 text-xl italic">
                  {pendingEvent.kind === "hiding"
                    ? `${byId(pendingEvent.target).name} is hiding something under the table.`
                    : `A letter has just arrived for ${byId(pendingEvent.target).name}.`}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {frozen
                    ? "The session has ended. This moment is frozen with the rest of the room."
                    : "Free to look. But the clock doesn't stop, and neither do they."}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={frozen}
                    onClick={() => resolveEvent(true)}
                    className="border border-[var(--amber)] px-4 py-2 text-xs tracking-[0.25em] text-[var(--amber)] hover:bg-[var(--amber)] hover:text-black transition-colors disabled:opacity-40"
                  >
                    {frozen
                      ? "SESSION ENDED"
                      : pendingEvent.kind === "hiding"
                        ? "LOOK"
                        : "READ IT"}
                  </button>
                  <button
                    type="button"
                    disabled={frozen}
                    onClick={() => resolveEvent(false)}
                    className="border border-[var(--line)] px-4 py-2 text-xs tracking-[0.25em] text-[var(--muted)] hover:border-[var(--muted)] transition-colors disabled:opacity-40"
                  >
                    {frozen ? "SESSION ENDED" : "IGNORE IT"}
                  </button>
                </div>
              </div>
            )}

            <div className="mt-6 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
              <div className="space-y-4">
                {/* transcript */}
                <section className="border border-[var(--line)] bg-[var(--surface)]">
                  <p className="border-b border-[var(--line)] px-4 py-2.5 text-[11px] tracking-[0.3em] text-[var(--muted)]">
                    {frozen ? "TRANSCRIPT — FROZEN" : "TRANSCRIPT — LIVE FEED"}
                  </p>
                  <div className="relative">
                    {pendingEvent && !frozen && (
                      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center px-3 pt-3">
                        <p
                          role="status"
                          aria-live="polite"
                          className="fade-up border border-[var(--amber-dim)] bg-black/70 px-5 py-3 text-xs tracking-[0.25em] text-[var(--amber)] shadow-lg backdrop-blur-sm"
                        >
                          WAITING FOR EVENT RESPONSE
                        </p>
                      </div>
                    )}
                    <div
                      ref={feedRef}
                      onScroll={onFeedScroll}
                      className="thin-scroll h-[380px] overflow-y-auto px-4 py-3 space-y-3"
                    >
                      {transcript.map((l) => (
                        <div key={l.id} className="fade-up flex gap-3">
                          <img
                            src={byId(l.speaker).img}
                            alt={byId(l.speaker).name}
                            className={`h-10 w-10 shrink-0 object-cover border ${speaking === l.speaker ? "border-[var(--amber)]" : "border-[var(--line)] grayscale-[40%]"}`}
                          />
                          <p className="min-w-0 text-sm leading-relaxed [overflow-wrap:anywhere]">
                            <span className="tracking-[0.2em] text-[var(--amber)]">
                              {byId(l.speaker).name.toUpperCase()} —{" "}
                            </span>
                            <span className="text-[var(--ink)]/92">
                              {l.text}
                            </span>
                          </p>
                        </div>
                      ))}
                    </div>
                    {unread > 0 && (
                      <button
                        type="button"
                        onClick={scrollFeedToBottom}
                        className="fade-up absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap border border-[var(--amber-dim)] bg-black/85 px-3.5 py-1.5 text-[11px] tracking-[0.2em] text-[var(--amber)] shadow-[0_6px_24px_rgba(0,0,0,.8)] hover:bg-[var(--amber)] hover:text-black transition-colors"
                      >
                        ↓ {unread} new statement{unread === 1 ? "" : "s"}
                      </button>
                    )}
                  </div>
                </section>

                <section className="border border-[var(--line)] bg-[var(--surface)]">
                  <div className="flex items-center gap-2 border-b border-[var(--line)] px-4 py-2.5">
                    <FileText size={14} className="text-[var(--amber)]" />
                    <p className="text-[11px] tracking-[0.3em] text-[var(--muted)]">
                      NOTES — CHARACTER FILES
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-5">
                    {CHARACTERS.map((c) => {
                      const count = clues.filter((clue) =>
                        clue.observations.some(
                          (observation) => observation.characterId === c.id,
                        ),
                      ).length;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          aria-pressed={notesCharacterId === c.id}
                          onClick={() => setNotesCharacterId(c.id)}
                          className={`border px-2 py-2 text-left transition-colors ${notesCharacterId === c.id ? "border-[var(--amber)] bg-[var(--amber)]/10" : "border-[var(--line)] hover:border-[var(--amber-dim)]"}`}
                        >
                          <span className="block font-display font-bold">
                            {c.name}
                          </span>
                          <span className="block text-[10px] tracking-wider text-[var(--muted)]">
                            {count} CLUE{count === 1 ? "" : "S"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="border-t border-[var(--line)] px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={notesCharacter.img}
                        alt=""
                        className="h-14 w-14 border border-[var(--amber-dim)] object-cover object-top shadow-[0_0_0_1px_rgba(217,154,61,.35)]"
                      />
                      <div>
                        <h2 className="font-display text-xl font-bold">
                          {notesCharacter.name}
                        </h2>
                        <p className="text-xs text-[var(--muted)]">
                          {notesCharacter.role}
                        </p>
                      </div>
                    </div>
                      <div className="mt-4 border-t border-[var(--line)] pt-4">
                        <div className="mb-3 flex items-center justify-between">
                          <p className="text-[10px] tracking-[0.25em] text-[var(--amber)]">
                            ANSWER ANALYSIS
                          </p>
                          <span className="text-[10px] text-[var(--faint)]">
                            {characterAnswers.length} ANSWER{characterAnswers.length === 1 ? "" : "S"}
                          </span>
                        </div>
                        {characterAnswers.length === 0 ? (
                          <p className="border border-dashed border-[var(--line)] px-3 py-3 text-sm text-[var(--faint)]">
                            No spoken answers yet.
                          </p>
                        ) : (
                          <div className="border border-[var(--line)] bg-black/10 px-3 py-3">
                            {[
                              ["Mirroring", aggregateAnswerAnalysis.mirroring, "var(--amber)"],
                              ["Over-precise", aggregateAnswerAnalysis.overPrecise, "#8f9bb3"],
                            ].map(([label, value, color]) => (
                              <div key={String(label)} className="mt-2.5 first:mt-0">
                                <div className="mb-1 flex items-center justify-between text-[10px] tracking-[0.12em]">
                                  <span className="text-[var(--muted)]">{label}</span>
                                  <span className="text-[var(--ink)]">{value}%</span>
                                </div>
                                <div className="h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
                                  <div
                                    className="h-full rounded-full transition-[width] duration-500"
                                    style={{
                                      width: `${value}%`,
                                      backgroundColor: String(color),
                                    }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    {notesClues.length === 0 ? (
                      <p className="mt-4 border border-dashed border-[var(--line)] px-3 py-4 text-sm text-[var(--faint)]">
                        No clues filed for {notesCharacter.name} yet. Use a
                        probe or inspect a room event to add a note here.
                      </p>
                    ) : (
                      <div className="mt-4 space-y-3">
                        {notesClues.map((clue) => {
                          const observation = clue.observations.find(
                            (item) => item.characterId === notesCharacterId,
                          )!;
                          return (
                            <article
                              key={clue.id}
                              className="border border-[var(--line)] border-l-2 border-l-[var(--amber)] px-3 py-3"
                            >
                              <div className="flex items-center gap-2">
                                <h3 className="text-xs tracking-[0.2em] text-[var(--amber)]">
                                  {clue.title}
                                </h3>
                                {clue.pinned && (
                                  <Pin
                                    size={12}
                                    aria-label="Pinned clue"
                                    className="ml-auto shrink-0 text-[var(--amber)]"
                                  />
                                )}
                              </div>
                              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[var(--ink)]/90 [overflow-wrap:anywhere]">
                                {observation.text}
                              </p>
                              <p className="mt-2 text-[13px] italic leading-relaxed text-[var(--muted)]">
                                {clue.note}
                              </p>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </section>
              </div>

              {/* actions + clues */}
              <section>
                <div className="border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
                  <p className="text-[11px] tracking-[0.3em] text-[var(--muted)]">
                    PROBE ACTIONS — 1 TOKEN + 30 SECONDS EACH
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    <ActionBtn
                      icon={<Coffee size={17} />}
                      label="Offer coffee to everyone"
                      sub="Watch who tastes, who reviews"
                      exhausted={
                        frozen
                          ? "SESSION ENDED"
                          : tokens <= 0
                            ? "NO TOKENS LEFT"
                            : used.includes("coffee:all")
                              ? "ALREADY SERVED"
                              : null
                      }
                      onClick={doCoffee}
                    />
                    <ActionBtn
                      icon={<MessagesSquare size={17} />}
                      label={
                        targeting === "aside"
                          ? "Choose a person…"
                          : "Take someone aside"
                      }
                      sub={
                        targeting === "aside"
                          ? "Tap a glowing portrait — or press again to cancel"
                          : "You choose the question. Real memories have furniture in them"
                      }
                      active={targeting === "aside"}
                      exhausted={
                        frozen
                          ? "SESSION ENDED"
                          : tokens <= 0
                            ? "NO TOKENS LEFT"
                            : CHARACTERS.every((c) =>
                                  used.includes(`aside:${c.id}`),
                                )
                              ? "EVERYONE ASKED"
                              : null
                      }
                      onClick={() => onTargetedAction("aside")}
                      suppressClickSound
                    />
                    <ActionBtn
                      icon={<Smartphone size={17} />}
                      label={
                        targeting === "phone"
                          ? "Choose a person…"
                          : "Check a phone"
                      }
                      sub={
                        targeting === "phone"
                          ? "Tap a glowing portrait — or press again to cancel"
                          : "A life leaves residue"
                      }
                      active={targeting === "phone"}
                      exhausted={
                        frozen
                          ? "SESSION ENDED"
                          : tokens <= 0
                            ? "NO TOKENS LEFT"
                            : CHARACTERS.every((c) =>
                                  used.includes(`phone:${c.id}`),
                                )
                              ? "EVERY PHONE CHECKED"
                              : null
                      }
                      onClick={() => onTargetedAction("phone")}
                      suppressClickSound
                    />
                    <ActionBtn
                      icon={<GlassWater size={17} />}
                      label="Drop a glass"
                      sub="Bodies react before personalities can"
                      suppressClickSound
                      exhausted={
                        frozen
                          ? "SESSION ENDED"
                          : tokens <= 0
                            ? "NO TOKENS LEFT"
                            : used.includes("startle:all")
                              ? "GLASS ALREADY DROPPED"
                              : null
                      }
                      onClick={doStartle}
                    />
                    <ActionBtn
                      icon={<UserCheck size={17} />}
                      label="Ask the observer"
                      sub="Rules out one person as human. No time cost"
                      suppressClickSound
                      exhausted={
                        frozen
                          ? "SESSION ENDED"
                          : tokens <= 0
                            ? "NO TOKENS LEFT"
                            : used.filter((k) => k.startsWith("hint:"))
                                  .length >= MAX_HINTS
                              ? "HINTS USED"
                              : null
                      }
                      onClick={doHint}
                    />
                  </div>
                  {feedback && (
                    <p
                      key={feedback.id}
                      className="feedback-pop mt-2.5 border border-[var(--amber-dim)] bg-black/50 px-3 py-2 text-xs text-[var(--amber)] [overflow-wrap:anywhere]"
                    >
                      {feedback.text}
                    </p>
                  )}
                  {tokens <= 0 && (
                    <p className="mt-2 flex items-center gap-2 text-xs text-[var(--red)]">
                      <CircleAlert size={13} /> No tokens left. From here, it's
                      instinct.
                    </p>
                  )}
                </div>

                <div className="mt-4 space-y-3">
                  {clues.length === 0 && (
                    <p className="border border-dashed border-[var(--line)] px-4 py-5 text-sm text-[var(--faint)]">
                      <Eye size={15} className="mb-1" /> No clues yet. The
                      debate is free. The truth costs tokens.
                    </p>
                  )}
                  {clues.map((clue) => (
                    <article
                      key={clue.id}
                      id={`clue-${clue.id}`}
                      className={`fade-up scroll-mt-24 border border-l-2 bg-[var(--surface)] px-4 py-3 transition-shadow duration-700 ${clue.id === newClueId ? "border-[var(--amber)] border-l-[var(--amber)] shadow-[0_0_0_1px_var(--amber),0_0_32px_rgba(217,154,61,.35)]" : "border-[var(--line)] border-l-[var(--amber)]"}`}
                    >
                      <div className="flex items-start gap-2">
                        <h2 className="text-xs tracking-[0.25em] text-[var(--amber)]">
                          {clue.title}
                          {clue.id === newClueId && (
                            <span className="ml-2 bg-[var(--amber)] px-1.5 py-0.5 text-[10px] font-bold tracking-widest text-black">
                              NEW
                            </span>
                          )}
                        </h2>
                        <button
                          type="button"
                          aria-label={
                            clue.pinned
                              ? "Unpin clue"
                              : "Pin clue to suspicion board"
                          }
                          onClick={() =>
                            setClues((prev) =>
                              prev.map((x) =>
                                x.id === clue.id
                                  ? { ...x, pinned: !x.pinned }
                                  : x,
                              ),
                            )
                          }
                          className={`ml-auto shrink-0 border px-2 py-1 text-[10px] tracking-wider ${clue.pinned ? "border-[var(--amber)] bg-[var(--amber)] text-black" : "border-[var(--line)] text-[var(--muted)]"}`}
                        >
                          <Pin size={11} className="inline" />{" "}
                          {clue.pinned ? "PINNED" : "PIN"}
                        </button>
                      </div>
                      {clue.observations.length > 1 ? (
                        <div className="mt-3 divide-y divide-[var(--line)] border border-[var(--line)]">
                          {clue.observations.map((o, i) => {
                            const person = byId(o.characterId);
                            return (
                              <div
                                key={o.characterId}
                                className={`flex gap-3 px-3 py-3 ${i % 2 ? "bg-black/30" : "bg-[var(--surface2)]"}`}
                              >
                                <img
                                  src={person.img}
                                  alt={person.name}
                                  style={{
                                    width: 44,
                                    height: 44,
                                    flex: "none",
                                  }}
                                  className="border border-[var(--amber-dim)] object-cover object-top"
                                />
                                <div className="min-w-0">
                                  <p className="text-xs font-bold tracking-[0.25em] text-[var(--amber)]">
                                    {person.name.toUpperCase()}{" "}
                                    <span className="font-normal normal-case tracking-normal text-[var(--faint)]">
                                      · {person.role}
                                    </span>
                                  </p>
                                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]/95 [overflow-wrap:anywhere]">
                                    {o.text}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : clue.observations.length === 1 ? (
                        <div className="mt-3 flex gap-3">
                          <img
                            src={byId(clue.observations[0].characterId).img}
                            alt={byId(clue.observations[0].characterId).name}
                            style={{ width: 44, height: 44, flex: "none" }}
                            className="border border-[var(--amber-dim)] object-cover object-top"
                          />
                          <p className="min-w-0 whitespace-pre-line text-sm leading-relaxed text-[var(--ink)]/95 [overflow-wrap:anywhere]">
                            {clue.body}
                          </p>
                        </div>
                      ) : (
                        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[var(--ink)]/90 [overflow-wrap:anywhere]">
                          {clue.body}
                        </p>
                      )}
                      <p className="mt-2 text-[13px] italic leading-relaxed text-[var(--muted)]">
                        {clue.note}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            {/* suspicion board */}
            <section className="mt-8 border border-[var(--line)] bg-[var(--surface)] px-4 py-4">
              <p className="flex items-center gap-2 text-[11px] tracking-[0.3em] text-[var(--muted)]">
                <ShieldQuestion size={14} /> SUSPICION BOARD
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-5">
                {CHARACTERS.map((c) => (
                  <div
                    key={c.id}
                    className="border border-[var(--line)] px-3 py-2"
                  >
                    <p className="font-display font-bold">{c.name}</p>
                    <p
                      className={`text-[11px] tracking-widest ${marks[c.id] === "suspect" ? "text-[var(--red)]" : "text-[var(--muted)]"}`}
                    >
                      {marks[c.id] ? marks[c.id]!.toUpperCase() : "UNMARKED"} ·{" "}
                      {levels[c.id]}%
                    </p>
                    <div className="mt-1.5 h-1 bg-black">
                      <div
                        className="h-full bg-[var(--amber)] transition-all"
                        style={{ width: `${levels[c.id]}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              {clues.some((c) => c.pinned) && (
                <div className="mt-3 space-y-1">
                  {clues
                    .filter((c) => c.pinned)
                    .map((c) => (
                      <p key={c.id} className="text-sm text-[var(--muted)]">
                        <Pin size={12} className="inline text-[var(--amber)]" />{" "}
                        {c.title}
                      </p>
                    ))}
                </div>
              )}
            </section>
          </div>
        </main>
      )}

      {phase === "ended" && result && (
        <main className="lamp mx-auto max-w-3xl px-4 pb-16 pt-10">
          <p className="text-center text-[11px] tracking-[0.4em] text-[var(--muted)] flex items-center justify-center gap-2">
            <Stamp size={13} /> HALCYON SOCIAL SYSTEMS — SESSION 07 — VERDICT
          </p>
          <h1 className="font-display mt-4 text-center text-[clamp(1.9rem,6.5vw,3.4rem)] font-black leading-tight">
            {result.correct
              ? "You found who is not human."
              : `Phew. Does ${byId(result.accused).name} show no emotions… or can you no longer trust anyone?`}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-[var(--muted)]">
            {result.correct
              ? "Good job. Trust your psychological instincts — your brain still works. It caught what no checklist could: a person-shaped smoothness where a life should have been."
              : byId(result.accused).misread}
          </p>

          <div className="relative mx-auto mt-8 max-w-sm">
            <img
              src={byId(aiId).img}
              alt={byId(aiId).name}
              className="h-[420px] w-full object-cover border border-[var(--amber)]"
            />
            <div className="absolute inset-0 blinds opacity-60" />
            <div className="absolute bottom-0 left-0 right-0 bg-black/80 px-4 py-3 text-center">
              <p className="text-[11px] tracking-[0.35em] text-[var(--red)]">
                THE MACHINE WAS
              </p>
              <p className="font-display text-3xl font-bold">
                {byId(aiId).name}
              </p>
              <p className="text-xs italic text-[var(--muted)]">
                {result.correct
                  ? "It smiles, politely, and thanks you for the conversation."
                  : "It smiles at you from across the table. It was smiling the whole time."}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-4 text-center">
            {[
              ["SCORE", String(result.score)],
              ["TIME LEFT", fmt(timeLeft)],
              ["TOKENS UNUSED", String(tokens)],
              ["CLUES GATHERED", String(clues.length)],
            ].map(([k, v]) => (
              <div key={k} className="bg-[var(--surface)] px-3 py-3">
                <p className="text-[10px] tracking-[0.3em] text-[var(--faint)]">
                  {k}
                </p>
                <p className="font-display mt-1 text-2xl font-bold text-[var(--amber)]">
                  {v}
                </p>
              </div>
            ))}
          </div>
          {saveNote && (
            <p className="mt-2 text-center text-xs text-[var(--faint)]">
              {saveNote}
            </p>
          )}

          <div className="mt-6 border border-[var(--line)] bg-[var(--surface)] px-4 py-4">
            <p className="text-xs tracking-[0.3em] text-[var(--amber)]">
              THE TELLS — {byId(aiId).name.toUpperCase()}, IN RETROSPECT
            </p>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--muted)]">
              {byId(aiId).tells.map((t) => (
                <li key={t}>— {t}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              <span className="text-[var(--ink)]">
                Tonight's red herring was {byId(decoyId).name}
              </span>{" "}
              — {DECOY[decoyId].label}. Every session, a different human carries
              the suspicious trait, and the rest run warmer. There is no one at
              this table you can learn to never pick.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              <span className="text-[var(--ink)]">
                Why it was harder this time:
              </span>{" "}
              the machine has learned to perform imperfection — specifics,
              slang, small mistakes, a flash of annoyance. No single line
              convicts it, and the humans sound scripted often enough to ruin
              any checklist. The real tell is a pattern across the whole
              session: its specific memories never connect to each other and
              quietly contradict on names and places; it never truly changes its
              mind, only rephrases; its emotions always match the room's
              average, never too much or too little; and it never mishears or
              loses a thread in a way that costs it anything. You needed two or
              three clues that agreed with each other. That is the experiment
              working as designed.
            </p>
            <p className="mt-4 text-xs tracking-[0.3em] text-[var(--amber)]">
              WHAT YOU WORKED WITH
            </p>
            {clues.length === 0 ? (
              <p className="mt-2 text-sm text-[var(--muted)]">
                No probes. You accused on instinct alone — which is either the
                purest form of this experiment, or the laziest.
              </p>
            ) : (
              <ul className="mt-2 space-y-1 text-sm text-[var(--muted)]">
                {clues.map((c) => (
                  <li key={c.id}>
                    — {c.title}
                    {c.pinned ? " (pinned)" : ""}
                    <span className="block pl-4 text-xs italic opacity-80">
                      {clueVerdict(c, aiId, decoyId)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-sm italic leading-relaxed text-[var(--muted)]">
              Halcyon's thesis, for the file: humans don't detect machines by
              spotting errors. They detect them by noticing an absence — of
              mess, of contradiction, of a body that interrupts. And sometimes
              they notice that absence in a person who is simply hurt, or shy,
              or performing to survive the room. That mistake is data too.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (!result) return;
                track.gameReplayed(result.correct);
                startGame();
              }}
              className="flex items-center gap-2 border border-[var(--amber)] bg-black/50 px-6 py-3.5 text-xs tracking-[0.3em] text-[var(--amber)] hover:bg-[var(--amber)] hover:text-black transition-colors"
            >
              <RotateCcw size={15} /> NEXT SESSION — NEW MACHINE, NEW TOPIC
            </button>
            <button
              type="button"
              onClick={() => setPhase("intro")}
              className="border border-[var(--line)] px-6 py-3.5 text-xs tracking-[0.3em] text-[var(--muted)] hover:border-[var(--muted)] transition-colors"
            >
              BACK TO THE DOOR
            </button>
          </div>

          <div className="mt-8 space-y-4">
            <CaseFile />
            {archive}
          </div>
        </main>
      )}

      {tutorial !== null && tutorialStep && phase === "playing" && !accusing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tutorial-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 px-4"
        >
          <div className="w-full max-w-md border border-[var(--amber-dim)] bg-[var(--surface)] px-6 py-7">
            <p className="flex items-center justify-between text-xs tracking-[0.3em] text-[var(--amber)]">
              <span>
                HOW TO PLAY — {tutorial + 1}/{TUTORIAL_STEPS.length}
              </span>
              <span className="flex gap-1.5" aria-hidden="true">
                {TUTORIAL_STEPS.map((s, i) => (
                  <span
                    key={s.title}
                    className={`h-1.5 w-1.5 rounded-full ${i === tutorial ? "bg-[var(--amber)]" : "bg-[var(--line)]"}`}
                  />
                ))}
              </span>
            </p>
            <h2
              id="tutorial-title"
              className="font-display mt-3 text-3xl font-bold"
            >
              {tutorialStep.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]/90">
              {tutorialStep.body}
            </p>
            <p className="mt-3 text-xs text-[var(--muted)]">
              The clock and conversation are paused while you read.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={closeTutorial}
                className="border border-[var(--line)] px-3 py-2 text-[11px] tracking-[0.25em] text-[var(--muted)] hover:border-[var(--amber)] hover:text-[var(--amber)] transition-colors"
              >
                SKIP
              </button>
              <div className="ml-auto flex gap-2">
                {tutorial > 0 && (
                  <button
                    type="button"
                    onClick={() => setTutorial(tutorial - 1)}
                    className="border border-[var(--amber-dim)] px-4 py-2 text-[11px] tracking-[0.25em] text-[var(--amber)] hover:border-[var(--amber)] transition-colors"
                  >
                    BACK
                  </button>
                )}
                <button
                  type="button"
                  autoFocus
                  onClick={() =>
                    tutorial === TUTORIAL_STEPS.length - 1
                      ? closeTutorial()
                      : setTutorial(tutorial + 1)
                  }
                  className="inline-flex items-center gap-2 border border-[var(--amber)] bg-[var(--amber)] px-5 py-2 text-xs font-bold tracking-[0.25em] text-black"
                >
                  {tutorial === TUTORIAL_STEPS.length - 1 ? "START" : "NEXT"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {paused && tutorial === null && phase === "playing" && !accusing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="paused-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 px-4"
        >
          <div className="w-full max-w-md border border-[var(--amber-dim)] bg-[var(--surface)] px-6 py-7 text-center">
            <p className="flex items-center justify-center gap-2 text-xs tracking-[0.3em] text-[var(--amber)]">
              <Pause size={14} /> SESSION PAUSED
            </p>
            <h2
              id="paused-title"
              className="font-display mt-3 text-3xl font-bold"
            >
              Take your time.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              The clock and conversation are paused. Resume when you’re ready.
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => setPaused(false)}
              className="mt-6 inline-flex items-center gap-2 border border-[var(--amber)] bg-[var(--amber)] px-5 py-3 text-xs font-bold tracking-[0.25em] text-black hover:bg-transparent hover:text-[var(--amber)] transition-colors"
            >
              <Play size={14} /> RESUME SESSION
            </button>
          </div>
        </div>
      )}

      {/* accusation overlay */}
      {accusing && phase === "playing" && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/88 pt-[max(1rem,var(--safe-area-inset-top))] pb-8">
          <div className="flex min-h-full items-center justify-center px-4">
            <div className="w-full max-w-2xl border border-[var(--red)] bg-[var(--surface)] px-5 py-6">
              <p className="flex items-center gap-2 text-[11px] tracking-[0.35em] text-[var(--red)]">
                <Crosshair size={14} /> THE ACCUSATION
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.5rem,5vw,2.2rem)] font-bold leading-tight">
                {forced
                  ? "Time. Point at the machine."
                  : "Point at the machine. There's no taking it back."}
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {CHARACTERS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setAccusePick(c.id)}
                    className={`border text-left transition-all ${accusePick === c.id ? "border-[var(--red)] shadow-[0_0_24px_rgba(194,46,36,.45)]" : "border-[var(--line)]"}`}
                  >
                    <img
                      src={c.img}
                      alt={c.name}
                      className={`h-28 w-full object-cover ${accusePick === c.id ? "" : "grayscale-[50%] brightness-75"}`}
                    />
                    <span className="block px-2 py-1.5">
                      <span className="font-display font-bold">{c.name}</span>
                      <span className="block text-[10px] text-[var(--muted)]">
                        {marks[c.id] ? marks[c.id]!.toUpperCase() : "UNMARKED"}{" "}
                        · {levels[c.id]}%
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={!accusePick}
                  onClick={accuse}
                  className="border border-[var(--red)] bg-[var(--red)] px-5 py-3 text-xs tracking-[0.3em] text-white disabled:opacity-35"
                >
                  {accusePick
                    ? `ACCUSE ${byId(accusePick).name.toUpperCase()}`
                    : "CHOOSE SOMEONE"}
                </button>
                <button
                  type="button"
                  onClick={() => setAccusing(false)}
                  className="border border-[var(--amber-dim)] px-5 py-3 text-xs tracking-[0.3em] text-[var(--amber)] hover:border-[var(--amber)] hover:bg-[var(--amber)] hover:text-black transition-colors"
                >
                  {forced
                    ? "← REVIEW THE SESSION FIRST"
                    : "NOT YET — BACK TO THE ROOM"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CaseFile() {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[var(--line)] bg-[var(--surface)]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-2 px-4 py-3 text-left text-xs tracking-[0.25em] text-[var(--amber)]"
      >
        <FileText size={14} className="shrink-0" />
        <span className="min-w-0 [overflow-wrap:anywhere]">
          CASE FILE — HOW THIS EXPERIMENT WORKS
        </span>
        <ChevronDown
          size={14}
          className={`ml-auto shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="space-y-3 px-4 pb-5 pt-1 text-sm leading-relaxed text-[var(--muted)]">
          <p>
            <span className="text-[var(--ink)]">The loop:</span> OBSERVE the
            debate, then PROBE with 4 tokens (each costs 30 seconds), DISTURB
            the room and watch bodies not words, then ACCUSE before the clock
            dies.
          </p>
          <p>
            <span className="text-[var(--ink)]">
              The tells are a pattern, not a line.
            </span>{" "}
            This machine performs imperfection: specifics, slang, small mistakes
            corrected mid-sentence. But it never truly derails the conversation,
            never mishears, and its agreement never adds anything new — while
            the humans interrupt, forget, contradict themselves, and get
            distracted by coffee and their own bodies. Each session one human
            also carries a temporary suspicious trait — flat, rehearsed,
            evasive, performing, abstract — and it is a different person every
            time, so there is nobody you can learn to never pick. What gives the
            machine away only emerges across the session: memories that don't
            connect or quietly contradict on names and places, a mind that
            rephrases but never changes, feelings that always match the room.
            Combine two or three clues. One probe will not save you.
          </p>
          <p>
            <span className="text-[var(--ink)]">
              Difficulty, in the full study:
            </span>{" "}
            Session 01 gives you 6 tokens and an obvious machine. Session 12
            gives you 2 tokens, a better liar, and a topic designed to make
            humans sound scripted.
          </p>
          <p>
            <span className="text-[var(--ink)]">Future rooms:</span> a dinner
            party where the AI must eat; a group chat where it must typo
            convincingly; a funeral where it must grieve; a first date where it
            must want something.
          </p>
        </div>
      )}
    </div>
  );
}

function ActionBtn({
  icon,
  label,
  sub,
  exhausted,
  active,
  onClick,
  suppressClickSound = false,
}: {
  icon: ReactNode;
  label: string;
  sub: string;
  exhausted: string | null;
  active?: boolean;
  onClick: () => void;
  suppressClickSound?: boolean;
}) {
  // Always bright and live unless genuinely exhausted — and then it says why.
  return (
    <button
      type="button"
      disabled={exhausted !== null}
      onClick={onClick}
      aria-pressed={active || undefined}
      data-no-click-sound={suppressClickSound || undefined}
      className={`flex items-start gap-3 border px-3.5 py-3 text-left transition-all ${
        active
          ? "border-[var(--amber)] bg-[var(--amber)] text-black shadow-[0_0_26px_rgba(217,154,61,.45)]"
          : exhausted
            ? "border-[var(--line)] bg-black/40 text-[var(--muted)] opacity-70"
            : "cursor-pointer border-[var(--amber-dim)] bg-[var(--surface2)] text-[var(--ink)] hover:border-[var(--amber)] hover:bg-[#2a2016] hover:shadow-[0_0_18px_rgba(217,154,61,.25)] active:translate-y-px"
      }`}
    >
      <span
        className={`mt-0.5 shrink-0 border p-1.5 ${active ? "border-black/50 text-black" : exhausted ? "border-[var(--line)] text-[var(--faint)]" : "border-[var(--amber-dim)] text-[var(--amber)]"}`}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-bold [overflow-wrap:anywhere]">
          {label}
        </span>
        <span
          className={`block text-xs italic ${active ? "text-black/75" : "text-[var(--muted)]"}`}
        >
          {sub}
        </span>
      </span>
      <span
        className={`ml-auto shrink-0 border px-1.5 py-1 text-[10px] font-bold tracking-widest ${
          active
            ? "border-black/60 text-black"
            : exhausted
              ? "border-[var(--red)]/60 text-[var(--red)]"
              : "border-[var(--amber-dim)] text-[var(--amber)]"
        }`}
      >
        {exhausted ?? "1 TOKEN · −30s"}
      </span>
    </button>
  );
}
