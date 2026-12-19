const CHARACTERS = [
  // === MONDSTADT ===
  {
    name: "Diluc",
    region: "Mondstadt",
    image: "images/diluc.webp",
    tagline: "Quietly protective, iron principles, zero small talk",
    desc: "Reserved and guarded on the surface, but fiercely dependable when it matters. He distrusts red tape and prefers handling things on his own terms.",
    scores: { W: 2, E: 1, M: 5, P: 1, G: 3, A: 4, S: 1, T: 4.5, R: 4.5 }
  },
  {
    name: "Kaeya",
    region: "Mondstadt",
    image: "images/kaeya.webp",
    tagline: "Charming banter, sharp reads, always holding a card back",
    desc: "Effortlessly social, witty, and fun to trade jabs with—yet always keeping a few layers hidden behind that easy smile.",
    scores: { W: 3, E: 3, M: 4, P: 5, G: 4, A: 3, S: 4, T: 3, R: 3.5 }
  },
  {
    name: "Venti",
    region: "Mondstadt",
    image: "images/venti.webp",
    tagline: "Free-spirited, playful, and impossible to pin down",
    desc: "Lighthearted, mischievous, and allergic to strict schedules. Great company in any crowd, though he values space and rarely opens up fully.",
    scores: { W: 4, E: 4, M: 2, P: 5, G: 3, A: 2, S: 5, T: 1, R: 5 }
  },
  {
    name: "Albedo",
    region: "Mondstadt",
    image: "images/albedo.webp",
    tagline: "Calm, analytical, quietly thoughtful",
    desc: "Composed, observant, and respectful of personal space. Most comfortable in quiet one-on-one company, carrying a subtle air of mystery.",
    scores: { W: 3, E: 1, M: 4, P: 2, G: 3, A: 3, S: 2, T: 4, R: 2.5 }
  },
  {
    name: "Bennett",
    region: "Mondstadt",
    image: "images/bennett.webp",
    tagline: "Unstoppable optimism, pure heart, golden retriever energy",
    desc: "Warm, enthusiastic, and fiercely loyal. Even when everything goes sideways, his sincerity makes every hangout feel safe and upbeat.",
    scores: { W: 5, E: 5, M: 1, P: 2, G: 1, A: 4, S: 4, T: 3, R: 2 }
  },
  {
    name: "Razor",
    region: "Mondstadt",
    image: "images/razor.webp",
    tagline: "Unfiltered loyalty, simple honesty, wild-hearted",
    desc: "Doesn't care much for city rules or small talk, but would do anything for the people he calls family. Quiet, earnest, and fiercely protective.",
    scores: { W: 4, E: 2.5, M: 1, P: 1, G: 1.5, A: 5, S: 1, T: 1.5, R: 4.5 }
  },
  {
    name: "Mika",
    region: "Mondstadt",
    image: "images/mika.webp",
    tagline: "Earnest, diligent, supportive, and grounded",
    desc: "Polite, thorough, and genuinely eager to help. Brings a steady, reassuring, and low-drama warmth to everyday life.",
    scores: { W: 4.5, E: 2.5, M: 1, P: 1, G: 1, A: 3.5, S: 2, T: 4, R: 1 }
  },
  {
    name: "Dahlia",
    region: "Mondstadt",
    image: "images/dahlia.webp",
    tagline: "Happy-go-lucky troublemaker with a clever streak",
    desc: "Way more upbeat and mischievous than his Deacon title suggests. Warm and social, yet sharp enough to cut mutually beneficial deals behind the scenes.",
    scores: { W: 4.5, E: 4.5, M: 2.5, P: 5, G: 3.5, A: 3.5, S: 5, T: 2, R: 4 }
  },
  {
    name: "Varka",
    region: "Mondstadt",
    image: "images/varka.webp",
    tagline: "Loud, carefree leader who makes everyone feel safe",
    desc: "Mature and protective without ever being stiff. Dodges paperwork and bends minor rules, yet you always know he has your back when it counts.",
    scores: { W: 4, E: 5, M: 5, P: 4, G: 2, A: 4, S: 5, T: 1, R: 4 }
  },
  {
    name: "Durin",
    region: "Mondstadt",
    image: "images/durin.webp",
    tagline: "Earnest, devoted, still figuring out the human world",
    desc: "Openly warm, honest about his mistakes, and deeply loyal. The type who stays right by your side even when you insist you want to be alone.",
    scores: { W: 5, E: 3, M: 1, P: 2, G: 1.5, A: 5, S: 3, T: 2, R: 2.5 }
  },

  // === LIYUE ===
  {
    name: "Zhongli",
    region: "Liyue",
    image: "images/zhongli.webp",
    tagline: "Composed, cultured, endlessly patient",
    desc: "Grounded, polite, and deeply respectful of promises. His calm presence turns even a slow walk or tea break into something steady and reassuring.",
    scores: { W: 3, E: 1, M: 5, P: 1, G: 2, A: 4, S: 3, T: 4, R: 1.5 }
  },
  {
    name: "Xiao",
    region: "Liyue",
    image: "images/xiao.webp",
    tagline: "Few words, solitary, always there the second you call",
    desc: "Guarded and bad at sweet talk, yet his devotion and protective instinct run deep. Thrives in quiet company away from noisy crowds.",
    scores: { W: 2, E: 1, M: 4, P: 1, G: 3, A: 5, S: 1, T: 4, R: 2 }
  },
  {
    name: "Xingqiu",
    region: "Liyue",
    image: "images/xingqiu.webp",
    tagline: "Polite exterior, playful schemer underneath",
    desc: "Clever, warm, and loves teasing the people he's close to. Idealistic about justice, though not above sneaking out of formal obligations.",
    scores: { W: 4, E: 3, M: 2, P: 4, G: 2, A: 3, S: 3, T: 3, R: 3 }
  },
  {
    name: "Chongyun",
    region: "Liyue",
    image: "images/chongyun.webp",
    tagline: "Sincere, disciplined, and easily flustered",
    desc: "Takes his training and principles seriously. No mind games, no drama—just steady, straightforward reliability.",
    scores: { W: 3, E: 1.5, M: 2.5, P: 1, G: 1, A: 3, S: 2, T: 4.5, R: 1.5 }
  },
  {
    name: "Baizhu",
    region: "Liyue",
    image: "images/baizhu.webp",
    tagline: "Gentle caretaker with a morally grey streak",
    desc: "Soft-spoken, attentive to your well-being, and always composed. Beneath the calm doctor persona lies someone willing to cross lines for his goals.",
    scores: { W: 4, E: 1, M: 5, P: 2, G: 3.5, A: 4, S: 3, T: 4, R: 3.5 }
  },
  {
    name: "Gaming",
    region: "Liyue",
    image: "images/gaming.webp",
    tagline: "Upbeat, hardworking, instantly friendly",
    desc: "High-energy, warm, and genuinely passionate about what he does. Brings easygoing joy to both big hangouts and everyday errands.",
    scores: { W: 5, E: 5, M: 2, P: 3, G: 1, A: 4, S: 5, T: 4, R: 2.5 }
  },

  // === INAZUMA ===
  {
    name: "Kaedehara Kazuha",
    region: "Inazuma",
    image: "images/kazuha.webp",
    tagline: "Poetic, calm, warm without ever being clingy",
    desc: "Goes wherever the wind takes him. Emotionally grounded and gentle, preferring freedom and quiet moments over rigid schedules.",
    scores: { W: 4, E: 1, M: 3, P: 2, G: 1, A: 2, S: 2, T: 1, R: 4 }
  },
  {
    name: "Kamisato Ayato",
    region: "Inazuma",
    image: "images/ayato.webp",
    tagline: "Polished strategist with a mischievous grin",
    desc: "Organized, mature, and always three steps ahead. Protective of his inner circle, with a sly sense of humor that keeps you guessing.",
    scores: { W: 3, E: 1, M: 5, P: 4, G: 4, A: 4, S: 3, T: 5, R: 2.5 }
  },
  {
    name: "Arataki Itto",
    region: "Inazuma",
    image: "images/itto.webp",
    tagline: "Loud, spontaneous, big-hearted, zero filter",
    desc: "Chaotic energy with a heart of gold. Rules and schedules aren't his strong suit, but his loyalty and enthusiasm never miss.",
    scores: { W: 5, E: 5, M: 1, P: 4, G: 2, A: 4, S: 5, T: 1, R: 5 }
  },
  {
    name: "Gorou",
    region: "Inazuma",
    image: "images/gorou.webp",
    tagline: "Loyal, earnest, protective, and dependable",
    desc: "Warm, disciplined, and completely transparent. Doesn't play games and always puts the safety of his people first.",
    scores: { W: 5, E: 3, M: 2, P: 1, G: 1, A: 5, S: 3, T: 4, R: 1 }
  },
  {
    name: "Thoma",
    region: "Inazuma",
    image: "images/thoma.webp",
    tagline: "Ultimate green flag—warm, organized, endlessly attentive",
    desc: "Gets along with everyone, keeps life running smoothly, and makes sure you always feel looked after. Openly affectionate and deeply reliable.",
    scores: { W: 5, E: 4, M: 4, P: 2, G: 1, A: 5, S: 5, T: 4.5, R: 1.5 }
  },
  {
    name: "Shikanoin Heizou",
    region: "Inazuma",
    image: "images/heizou.webp",
    tagline: "Sharp, teasing, trusts his gut over the manual",
    desc: "Playful detective who reads people fast. Even inside an institution, he'd much rather follow his own intuition than rigid procedure.",
    scores: { W: 3, E: 3, M: 3, P: 4, G: 3, A: 2, S: 3, T: 2, R: 4 }
  },

  // === SUMERU ===
  {
    name: "Alhaitham",
    region: "Sumeru",
    image: "images/alhaitham.webp",
    tagline: "Rational, independent, zero drama, values his peace",
    desc: "Direct, calm, and fiercely protective of his free time. Doesn't do sappy speeches, but gives you full respect and practical solutions.",
    scores: { W: 1, E: 1, M: 5, P: 2, G: 2, A: 1, S: 1, T: 4, R: 3.5 }
  },
  {
    name: "Cyno",
    region: "Sumeru",
    image: "images/cyno.webp",
    tagline: "Strict on the clock, deadpan dad-joker off the clock",
    desc: "Disciplined, principled, and fiercely loyal. Serious about justice, yet unexpectedly dorky and protective once he's off duty.",
    scores: { W: 3, E: 1, M: 4, P: 3, G: 2, A: 4, S: 2, T: 5, R: 1 }
  },
  {
    name: "Tighnari",
    region: "Sumeru",
    image: "images/tighnari.webp",
    tagline: "Blunt, thorough, cares through dry lectures",
    desc: "Organized and sharp, with zero patience for office politics. His concern often comes out as mild scolding because he actually pays attention.",
    scores: { W: 3.5, E: 2, M: 4, P: 2.5, G: 1, A: 4, S: 2.5, T: 4.5, R: 3 }
  },
  {
    name: "Wanderer",
    region: "Sumeru",
    image: "images/wanderer.webp",
    tagline: "Sharp-tongued, solitary, complex, allergic to fakeness",
    desc: "Sarcastic, guarded, and refuses to follow anyone's rules. Hard to earn his trust, though he quietly remembers the smallest details once you do.",
    scores: { W: 1, E: 2, M: 2, P: 3, G: 5, A: 2, S: 1, T: 2, R: 5 }
  },
  {
    name: "Kaveh",
    region: "Sumeru",
    image: "images/kaveh.webp",
    tagline: "Empathetic, expressive, idealistic, wears his heart out",
    desc: "Warm, passionate, and constantly putting others first. Full of energy when talking about what he loves and completely genuine.",
    scores: { W: 5, E: 4, M: 3, P: 2, G: 1, A: 4, S: 4, T: 3, R: 2.5 }
  },
  {
    name: "Sethos",
    region: "Sumeru",
    image: "images/sethos.webp",
    tagline: "Easygoing, quick to connect, loves good banter",
    desc: "Curious, outgoing, and effortless to hang out with. Flexible, fun, and never weighed down by overly rigid traditions.",
    scores: { W: 4, E: 4, M: 2, P: 4, G: 2, A: 3, S: 5, T: 2, R: 3.5 }
  },

  // === FONTAINE ===
  {
    name: "Neuvillette",
    region: "Fontaine",
    image: "images/neuvillette.webp",
    tagline: "Formal, fair, deeply empathetic beneath the poise",
    desc: "Composed, orderly, and deeply conscientious. May seem distant at first, yet carries an unusually gentle and sincere heart.",
    scores: { W: 3, E: 1, M: 5, P: 1, G: 1, A: 4.5, S: 1.5, T: 5, R: 1 }
  },
  {
    name: "Wriothesley",
    region: "Fontaine",
    image: "images/wriothesley.webp",
    tagline: "Laid-back authority, dry wit, steady under pressure",
    desc: "Mature and reliable without feeling uptight. Good at reading people, enjoys light teasing, and comfortable navigating grey areas.",
    scores: { W: 3, E: 2, M: 5, P: 4, G: 3, A: 4, S: 3, T: 4, R: 3 }
  },
  {
    name: "Lyney",
    region: "Fontaine",
    image: "images/lyney.webp",
    tagline: "Charismatic, flirty, fiercely protective, full of tricks",
    desc: "Expressive, smooth-talking, and deeply devoted to his family. Keeps a calculating side and a few secrets behind the stage smile.",
    scores: { W: 4, E: 4, M: 2.5, P: 5, G: 3, A: 5, S: 5, T: 4, R: 3 }
  },
  {
    name: "Freminet",
    region: "Fontaine",
    image: "images/freminet.webp",
    tagline: "Soft-spoken, shy, gentle, happiest in quiet spaces",
    desc: "Feels safest away from loud crowds. Patient, sincere, and offers a calm, judgment-free warmth.",
    scores: { W: 4, E: 1, M: 1, P: 1, G: 1, A: 3.5, S: 1, T: 3.5, R: 1.5 }
  },

  // === NATLAN ===
  {
    name: "Kinich",
    region: "Natlan",
    image: "images/kinich.webp",
    tagline: "Pragmatic, calm, few words, clear boundaries",
    desc: "Level-headed, efficient, and weighs everything carefully. Independent and low-drama, yet rock-solid once he commits.",
    scores: { W: 2, E: 1, M: 3, P: 1, G: 3, A: 2, S: 1, T: 4, R: 3 }
  },
  {
    name: "Ororon",
    region: "Natlan",
    image: "images/ororon.webp",
    tagline: "Quiet, eccentric, humble, close to nature",
    desc: "Prefers a peaceful life tending his crops away from crowds. Polite, soft-spoken, and genuinely kind despite carrying old scars.",
    scores: { W: 4, E: 1, M: 2, P: 1, G: 2, A: 3, S: 1, T: 1, R: 3.5 }
  },
  {
    name: "Ifa",
    region: "Natlan",
    image: "images/ifa.webp",
    tagline: "Chill vibe, friendly to all, dedicated caretaker",
    desc: "Easygoing and approachable, yet thorough and serious about his work. Scolds out of genuine worry and makes everyone feel at ease.",
    scores: { W: 5, E: 3, M: 4, P: 2, G: 1, A: 3.5, S: 5, T: 4, R: 2.5 }
  },

  // === SNEZHNAYA & POST-NATLAN ===
  {
    name: "Tartaglia",
    region: "Snezhnaya",
    image: "images/tartaglia.webp",
    tagline: "Upbeat, thrill-seeking, dangerous yet devoted to family",
    desc: "High-energy, warm toward the people he loves, and always chasing the next adrenaline rush. Equal parts friendly charm and sharp edge.",
    scores: { W: 4, E: 4, M: 3, P: 4, G: 4, A: 4, S: 4, T: 3, R: 3.5 }
  },
{
    name: "Flins",
    region: "Nod-Krai",
    image: "images/flins.webp",
    tagline: "Poetic, elegant loner keeping the past locked away",
    desc: "Solitary keeper of a lighthouse and graves. Reserved on the outside, yet thoughtful in how he chooses his words—just don't pry into his history.",
    scores: { W: 2, E: 1, M: 5, P: 2, G: 4, A: 2, S: 1, T: 3, R: 2.5 }
  },
  {
    name: "Illuga",
    region: "Nod-Krai",
    image: "images/illuga.webp",
    tagline: "Steady, optimistic, organized, fiercely protective",
    desc: "Calm and grounded even under pressure. Keeps everything running smoothly, chooses the front lines himself, and watches over his team with quiet resolve.",
    scores: { W: 4.5, E: 2, M: 4.5, P: 1, G: 1, A: 5, S: 3, T: 5, R: 1 }
  },
  {
    name: "Lohen",
    region: "Mondstadt",
    image: "images/lohen.webp",
    tagline: "Blunt, unruly, battle-obsessed, plays dirty",
    desc: "Youthful look, rough tongue, zero respect for routines or honor codes. Definitely grey-to-red flag, yet his core drive is getting strong enough to protect who he loves.",
    scores: { W: 2, E: 4, M: 2, P: 4, G: 5, A: 3, S: 2, T: 1, R: 5 }
  },
  {
    name: "Alyosha",
    region: "Snezhnaya",
    image: "images/alyosha.webp",
    tagline: "Casual, slightly grumpy, quiet sense of justice",
    desc: "Simple outdoor lifestyle, reliable, and quietly stands up for ordinary people—though his 'hunter' title is definitely hiding more than he lets on.",
    scores: { W: 2, E: 2, M: 4, P: 1, G: 3, A: 3, S: 2, T: 2, R: 3.5 }
  },
  {
    name: "Mitya",
    region: "Snezhnaya",
    image: "images/mitya.webp",
    tagline: "Chaotic genius, playful, master schedule-dodger",
    desc: "Boyish, mischievous, and allergic to strict timetables, yet somehow always delivers brilliant results. (Note: W & A scores are temporary estimates.)",
    scores: { W: 3, E: 4, M: 2, P: 5, G: 4, A: 2, S: 3, T: 1, R: 5 }
  },
  {
    name: "Valeriy",
    region: "Snezhnaya",
    image: "images/valeriy.webp",
    tagline: "Disciplined, intimidatingly strict, quietly considerate",
    desc: "Serious, structured, and dependable to the core. Runs a tight ship and seems stern at first, yet is more flexible and attentive to his people than he looks.",
    scores: { W: 2, E: 1, M: 5, P: 1, G: 3.5, A: 4, S: 2, T: 5, R: 1 }
  }
];