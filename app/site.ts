// Edit this file to change the text and contact details on the website.
export const coach = {
  name: "Louay Mzoughi",
  title: "2nd degree certified tennis coach",
  role: "Physical education teacher & certified tennis coach",
  location: "Sahline, Monastir, Tunisia",
  photo: "/louay.jpg",

  // Real contact details from the CV.
  phone: "+216 94 903 295",
  whatsapp: "21694903295", // digits only, country code first (no + or spaces)
  email: "louaymzoughi25@gmail.com",

  // Add these when you have them; empty ones show as "coming soon".
  youtube: "https://www.youtube.com/@TenniswithLou",
  linkedin: "https://www.linkedin.com/in/louay-mzoughi-7809a022b/",
  instagram: "https://www.instagram.com/louaymzoughi",
  facebook: "https://www.facebook.com/louaymzoughi",
}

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

export const bio = [
  "Louay Mzoughi is a physical education graduate and a 2nd degree certified tennis coach based in Sahline, Monastir. He coaches children and young players at Club Tennis Sayada and has taught physical education in secondary schools.",
  "He plans structured sessions with clear objectives, explains each skill simply, and adapts drills to a player's age and level. Alongside tennis he brings a background in badminton and taekwondo, and a strong interest in physical preparation, coordination and long-term development.",
];

export const objective =
  "To support each player's development with safe, positive and age-appropriate coaching, and to keep building toward an international coaching career.";

export const experience = [
  {
    role: "Tennis coach",
    place: "Club Tennis Sayada, Tunisia",
    points: [
      "Leads tennis for children and young players in a club setting.",
      "Builds sessions with clear objectives and progressive exercises.",
      "Develops the core strokes: forehand, backhand and serve.",
      "Works on movement, coordination, footwork, reaction and court positioning.",
      "Adapts drills and equipment to each player's age and level.",
    ],
  },
  {
    role: "Physical education teaching internship",
    place: "Lycée Ahmed Amara, El Kef",
    period: "Oct 2025 – May 2026",
    points: [
      "Prepared and taught PE lessons for secondary-school classes.",
      "Taught gymnastics, shot put and sprinting, from simple to complex.",
      "Practised class organisation, timing, equipment use and supervision.",
    ],
  },
];

export const education = [
  { title: "Bachelor's degree in Physical Education and Sports", place: "Higher Institute of Sport and Physical Education of El Kef" },
  { title: "Sports Baccalaureate", place: "2022" },
];

export const certifications = [
  "Tennis coaching certificate — 2nd degree (2026)",
  "Badminton coaching certificate",
  "Taekwondo black belt — former young champion",
];

export const skills = [
  "Session planning", "Technical instruction", "Physical preparation",
  "Sports pedagogy", "Youth development", "Coordination & footwork",
  "Communication", "Leadership", "Organisation",
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "French", level: "Professional" },
  { name: "English", level: "Working" },
  { name: "Spanish", level: "Learning" },
];

export const gallery = [
  { src: "/photos/g2.jpg", alt: "Louay with a group of young players at the net" },
  { src: "/photos/g3.jpg", alt: "Louay coaching a young player one to one" },
  { src: "/photos/g1.jpg", alt: "Louay with four of his students at sunset" },
  { src: "/photos/g4.jpg", alt: "Children training with cones and agility rings" },
  { src: "/photos/g7.jpg", alt: "The tennis court where lessons take place" },
  { src: "/photos/g5.jpg", alt: "A young player sprinting through a footwork drill" },
  { src: "/photos/g6.jpg", alt: "The court at sunset" },
  { src: "/photos/g8.jpg", alt: "Louay with a group of happy students" },
];
