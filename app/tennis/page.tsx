import type { Metadata } from "next";
import { PageHead, Rows, Section } from "../blocks";

export const metadata: Metadata = { title: "Tennis guide | Louay Mzoughi" };

const strokes = [
  { name: "Forehand", text: "Usually the first stroke players trust. Turn the shoulders early, meet the ball in front and finish the swing." },
  { name: "Backhand", text: "Played with one or two hands. Two hands give beginners more control; one hand gives more reach." },
  { name: "Serve", text: "Starts every point. A steady toss matters more than strength, and you get two chances." },
  { name: "Volley", text: "Hit before the bounce, near the net. Keep the movement short and the racket in front of you." },
  { name: "Smash", text: "An overhead shot used to answer a high ball. Move your feet first, then swing." },
  { name: "Slice and topspin", text: "Slice keeps the ball low. Topspin makes it dip into the court and jump after the bounce." },
];

const scoring = [
  { name: "Points", text: "15, 30, 40, then game. Zero is called love." },
  { name: "Deuce", text: "At 40 all, a player normally needs two points in a row: advantage, then game." },
  { name: "Set", text: "First to 6 games with a lead of 2. At 6 all, a tie-break is usually played to 7 points, win by 2." },
  { name: "Match", text: "Most matches are the best of 3 sets. Men play best of 5 at the Grand Slam tournaments." },
];

const court = [
  { name: "Length", text: "23.77 metres." },
  { name: "Width", text: "8.23 metres for singles and 10.97 metres for doubles." },
  { name: "Net height", text: "91.4 centimetres at the centre and 1.07 metres at the posts." },
  { name: "Surfaces", text: "Hard courts give an even bounce. Clay is slower and lets you slide. Grass is fast with a low bounce." },
];

const balls = [
  { name: "Red ball", text: "The slowest ball, on a small court. For first steps, usually up to about 8 years old." },
  { name: "Orange ball", text: "A little faster, on a longer court. Often around 8 to 10 years old." },
  { name: "Green ball", text: "Slightly slower than a yellow ball, on a full court. The last step before yellow." },
  { name: "Yellow ball", text: "The standard ball for older juniors and adults." },
];

const gear = [
  { name: "Racket", text: "Choose by size and weight, not by brand. Ask your coach before buying, especially for a child." },
  { name: "Shoes", text: "Court shoes support side-to-side movement better than running shoes." },
  { name: "Clothes and sun", text: "Light clothes, a cap and sunscreen." },
  { name: "Water", text: "Bring a full bottle and drink small amounts often." },
];

export default function Tennis() {
  return (
    <main>
      <PageHead kicker="Tennis" title="Tennis" text="Strokes, rules, the court and equipment, explained for players and parents." />
      <Section title="The main strokes"><Rows items={strokes} /></Section>
      <Section title="How scoring works"><Rows items={scoring} /></Section>
      <Section title="The court"><Rows items={court} /></Section>
      <Section title="Balls for young players" intro="Children aged 10 and under learn with slower balls, which makes rallies easier. Ages are a guide; ability matters too.">
        <Rows items={balls} />
      </Section>
      <Section title="What to bring"><Rows items={gear} /></Section>
    </main>
  );
}
