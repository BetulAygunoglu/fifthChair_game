
/* Scripted conversation beats: 3–6 exchanges that flow like talk, not
   monologues. Slots {a}/{b}/{c} are distinct people; humanOnly slots are
   never given to the machine (it never mishears, never truly derails),
   while the clean "anchor" slot may land on anyone. */
export interface BeatLine {
  who: number;
  humanOnly?: boolean;
  text: string;
}
export const BEATS: BeatLine[][] = [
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
