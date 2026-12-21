import type { CharId, TopicId, ProbeKind } from "./types";

/* AI opening positions: specific, messy, self-correcting — performed imperfection. */
export const TOPIC_AI: Record<TopicId, Record<CharId, string>> = {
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
export const HUMAN_BALANCED: Partial<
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
export const AI_PROBES: Record<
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
export const HUMAN_ALT: Partial<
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
export const QUIET: Record<CharId, string[]> = {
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
export const DECOY: Record<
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
export const WARM: Record<CharId, string[]> = {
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
export const REACTIONS_H = [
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
export const REACTIONS_A = [
  "That's a really good point, {prev}. I hadn't thought of it that way.",
  "Mm, yes. I think that's exactly right, actually.",
  "Ha. No, that's fair. That's a fair way to put it.",
  "I agree with {prev} on that. It makes a lot of sense.",
  "That's well said. I think we all feel that a bit.",
  "Right, yes. And I think that's true for a lot of people.",
];
export const INTERJECT_H = [
  "Ha—",
  "Wait wait wait.",
  "Oh, same.",
  "God, yes.",
  "Mm.",
  "Oof.",
  "No no no— sorry. Go on.",
];
