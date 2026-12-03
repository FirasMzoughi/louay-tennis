// Edit this file to change the text and contact details on the website.
export const coach = {
  name: "Louay Mzoughi",
  title: "Certified tennis coach, 2nd degree",
  location: "Sahline, Monastir, Tunisia",
  photo: "/louay.jpg",

  // Fill these in. Empty ones show as "coming soon".
  whatsapp: "", // digits only, with country code, e.g. 216 followed by the number
  email: "",
  linkedin: "", // full profile address, starting with https://
  instagram: "", // full profile address, starting with https://
  facebook: "", // full page address, starting with https://
};

export const programs = [
  {
    name: "Tennis for children",
    text: "First strokes, footwork and rallying, taught through games so children want to come back.",
  },
  {
    name: "Tennis for teens and adults",
    text: "Start from zero or sharpen your game: technique, consistency and match play.",
  },
  {
    name: "Badminton",
    text: "Grip, movement and shot control for beginners and improving players.",
  },
  {
    name: "Physical education and fitness",
    text: "Coordination, speed and endurance work from a physical education and sports teacher.",
  },
];

export const zones = [
  {
    id: "serve",
    label: "Serve",
    heading: "A serve you can trust",
    text: "A repeatable toss and a relaxed swing first. Placement next, then power.",
  },
  {
    id: "net",
    label: "Net play",
    heading: "Confidence at the net",
    text: "Split step, short punch volleys and the smash, so coming forward feels natural.",
  },
  {
    id: "baseline",
    label: "Baseline",
    heading: "Steady forehand and backhand",
    text: "Early preparation, clean contact and recovery steps to keep the rally going.",
  },
] as const;

export type ZoneId = (typeof zones)[number]["id"];

export const benefits = [
  { name: "A stronger heart and body", text: "Running, stopping and swinging work your heart, legs and trunk." },
  { name: "Coordination and reactions", text: "Reading a moving ball trains the eyes, hands and feet to work together." },
  { name: "Focus and calm", text: "Every point asks you to decide, reset and try again." },
  { name: "Confidence", text: "Seeing a skill improve with practice shows players what effort can do." },
  { name: "Respect and friendship", text: "Sport teaches turn taking, fair play and how to win and lose well." },
  { name: "A sport for life", text: "Racket sports can be played from childhood into older age." },
];

export const session = [
  { time: "10 minutes", name: "Warm up", text: "Light running, mobility and coordination games." },
  { time: "20 minutes", name: "Technique", text: "One focus for the day, such as the forehand or the serve." },
  { time: "15 minutes", name: "Movement and drills", text: "Footwork and repetition using the new skill." },
  { time: "10 minutes", name: "Play", text: "Points and games that put the skill to use." },
  { time: "5 minutes", name: "Cool down", text: "Easy movement, stretching and what to practise next." },
];

export const faq = [
  { q: "I have never played. Can I start?", a: "Yes. Lessons can begin from the first time you hold a racket." },
  { q: "What age can a child start?", a: "Many children start around 5 or 6 with games and slower balls. Send their age and we can discuss it." },
  { q: "Do I need my own racket?", a: "Ask before your first lesson, and do not buy one before getting advice on size." },
  { q: "How often should I practise?", a: "Once a week is a good start. Twice a week usually brings faster progress." },
  { q: "How much does a lesson cost?", a: "Send a message with the age, level and number of players to ask for the price." },
];
