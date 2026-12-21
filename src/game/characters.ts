import type { Character } from "./types";
import maraImg from "../assets/98589542cacf5558-image_2e89f1fe14f6.webp";
import eliasImg from "../assets/6868df8c02961b7a-image_18252e1d539f.webp";
import juneImg from "../assets/b0539ec31dad69d0-image_a7a9f9e6b133.webp";
import victorImg from "../assets/b45f9bdef4b26f0f-image_17a873d335c6.webp";
import renImg from "../assets/69d08886edc6e3fb-image_7a494158957a.webp";

export const CHARACTERS: Character[] = [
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
