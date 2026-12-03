import type { Metadata } from "next";
import { PageHead, Rows, Section } from "../blocks";

export const metadata: Metadata = { title: "Badminton guide | Louay Mzoughi" };

const shots = [
  { name: "Serve", text: "Hit underarm. A short serve stays close to the net; a high serve pushes your opponent back." },
  { name: "Clear", text: "A high shot to the back of the court that gives you time to recover." },
  { name: "Drop", text: "A soft shot that falls just over the net." },
  { name: "Smash", text: "A fast, downward overhead shot used to finish the rally." },
  { name: "Drive", text: "A flat, quick shot that travels just above the net." },
  { name: "Net shot", text: "A gentle touch played close to the net, so the shuttle barely crosses it." },
];

const scoring = [
  { name: "Every rally counts", text: "The side that wins the rally gets a point, whoever served." },
  { name: "Until 3 January 2027", text: "Games go to 21 points with a 2 point lead, up to a maximum of 30." },
  { name: "From 4 January 2027", text: "The Badminton World Federation moves to games of 15 points with a 2 point lead, up to a maximum of 21." },
  { name: "Match", text: "Best of 3 games." },
];

const court = [
  { name: "Size", text: "13.4 metres long, 5.18 metres wide for singles and 6.1 metres for doubles." },
  { name: "Net height", text: "1.524 metres at the centre and 1.55 metres at the posts." },
  { name: "Equipment", text: "A light racket, shuttlecocks and indoor shoes with good grip." },
];

export default function Badminton() {
  return (
    <main>
      <PageHead kicker="Badminton" title="Badminton" text="A fast racket sport that is easy to start and builds quick feet and reactions." />
      <Section title="The main shots"><Rows items={shots} /></Section>
      <Section title="How scoring works"><Rows items={scoring} /></Section>
      <Section title="The court and equipment"><Rows items={court} /></Section>
    </main>
  );
}
