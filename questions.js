// 9 Dimensions (1 = Low pole, 5 = High pole):
// W = Warmth      (Reserved / Quiet Care  <-> Openly Affectionate)
// E = Energy      (Calm / Low-key         <-> High-Energy / Upbeat)
// M = Maturity    (Peer / Youthful        <-> Grounded / Takes the Lead)
// P = Playfulness (Straightforward        <-> Banter / Teasing)
// G = Edge        (Transparent / Safe     <-> Hard-to-Read / Morally Grey)
// A = Attachment  (Independent / Spacious <-> Protective / Closely Involved)
// S = Social      (Private / Small Circle <-> Outgoing / Social Butterfly)
// T = Structure   (Spontaneous / Flexible <-> Organized / Routine-Driven)
// R = Rebel       (By-the-Book / Loyal    <-> Free Spirit / Own Rules)

const DIMENSIONS = {
  W: { name: "Warmth", low: "Quiet Care", high: "Openly Expressive" },
  E: { name: "Energy", low: "Calm & Low-key", high: "High-Energy" },
  M: { name: "Maturity", low: "Peer / Youthful", high: "Grounded & Leading" },
  P: { name: "Playfulness", low: "Straightforward", high: "Banter & Teasing" },
  G: { name: "Mystery / Edge", low: "Transparent", high: "Hard-to-Read" },
  A: { name: "Closeness", low: "Independent", high: "Protective & Involved" },
  S: { name: "Social Battery", low: "Small Circle", high: "Outgoing" },
  T: { name: "Structure", low: "Spontaneous", high: "Organized" },
  R: { name: "Rules", low: "By the Book", high: "Own Rules" }
};

const QUESTIONS = [
  // Round 1 (Q1 - Q9)
  { dim: "W", reverse: false, text: "After a rough day, I'd rather they openly comfort and hype me up than just quietly fix the problem." },
  { dim: "E", reverse: false, text: "My ideal weekend with someone is packed with spontaneous plans, laughs, and high energy." },
  { dim: "M", reverse: false, text: "When something goes wrong, I'm drawn to someone who immediately stays calm and takes charge." },
  { dim: "P", reverse: false, text: "Constant banter, teasing, and inside jokes are a must for me—otherwise it feels too stiff." },
  { dim: "G", reverse: false, text: "I'm more intrigued by people who stay a little mysterious instead of telling me everything about themselves right away." },  { dim: "A", reverse: false, text: "I love when someone checks in on me throughout the day—asking if I've eaten, got home safe, and how I'm doing." },
  { dim: "S", reverse: false, text: "I like being with someone who can walk into a room full of strangers and make friends effortlessly." },
  { dim: "T", reverse: false, text: "I feel way more relaxed with someone who plans trips, keeps a schedule, and is rarely late." },
  { dim: "R", reverse: false, text: "I respect people who bend the rules when the official way is slow or pointless." },

  // Round 2 (Q10 - Q18)
  { dim: "W", reverse: true,  text: "Overly sweet texts or constant verbal reassurance actually make me a little awkward." },
  { dim: "E", reverse: true,  text: "A quiet afternoon—grabbing coffee, reading, or sitting in comfortable silence—beats any loud hangout." },
  { dim: "M", reverse: true,  text: "I prefer a dynamic that feels like best friends figuring life out together rather than one person always acting like the adult." },
  { dim: "P", reverse: true,  text: "When we talk, I'd rather have honest, straightforward conversations than decode sarcasm or playful mind games." },
  { dim: "G", reverse: true,  text: "If someone is unpredictable or keeps a lot of secrets, I lose interest fast—I want to know where I stand." },
  { dim: "A", reverse: true,  text: "I need someone who is totally fine with us doing our own thing for a whole day without texting constantly." },
  { dim: "S", reverse: true,  text: "I'd much rather be with a homebody who has a tiny inner circle than someone who's always out socializing." },
  { dim: "T", reverse: true,  text: "Super strict schedules kill the mood for me; I prefer someone who is fine just going with the flow." },
  { dim: "R", reverse: true,  text: "I'm drawn to people who take their commitments, duties, and rules seriously." },

  // Round 3 (Q19 - Q27)
  { dim: "W", reverse: false, text: "I melt when someone remembers small emotional details and openly asks how I'm really holding up." },
  { dim: "E", reverse: false, text: "I like someone whose excitement is contagious—the kind of person who turns a normal errand into a fun memory." },
  { dim: "M", reverse: false, text: "I naturally lean toward someone who feels grounded, steady, and a little older in mindset." },
  { dim: "P", reverse: false, text: "I don't mind if they pull harmless pranks or mess with me just to get a reaction." },
  { dim: "G", reverse: false, text: "A slightly morally grey or mischievous streak makes someone way more interesting than being a total rule-abiding saint." },
  { dim: "A", reverse: false, text: "If I'm stressed and say 'I'm fine, leave me alone,' I secretly appreciate someone who stays by my side anyway." },
  { dim: "S", reverse: false, text: "I love when my person brings good energy to group hangouts and gets along with everyone." },
  { dim: "T", reverse: false, text: "Seeing someone genuinely dedicated, disciplined, and thorough about their work is really attractive to me." },
  { dim: "R", reverse: false, text: "I admire free spirits who refuse to be boxed in by titles, bureaucracy, or other people's expectations." },

  // Round 4 (Q28 - Q36)
  { dim: "W", reverse: true,  text: "Quiet acts of service—like handing me a jacket or fixing something without a word—hit harder than sweet words." },
  { dim: "E", reverse: true,  text: "Being around someone who is super loud or hyper all the time drains my social battery fast." },
  { dim: "M", reverse: true,  text: "I have a soft spot for someone a bit earnest, boyish, and still learning how to navigate things." },
  { dim: "P", reverse: true,  text: "Too much joking around gets tiring; I'd rather have someone who stays sincere when it counts." },
  { dim: "G", reverse: true,  text: "I prefer someone whose intentions are 100% transparent—what you see is what you get." },
  { dim: "A", reverse: true,  text: "I feel suffocated if someone worries over me too much or acts overly protective." },
  { dim: "S", reverse: true,  text: "Big friend groups and constant social events aren't really my thing—I prefer one-on-one time." },
  { dim: "T", reverse: true,  text: "I get bored with rigid routines; I like someone who's fine with ditching the plan last minute." },
  { dim: "R", reverse: true,  text: "I trust people who follow the rules and keep things orderly more than people who do whatever they want." }
];