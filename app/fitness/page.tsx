import type { Metadata } from "next";
import { PageHead, Rows, Section } from "../blocks";

export const metadata: Metadata = { title: "Fitness and health | Louay Mzoughi" };

const amounts = [
  { name: "Ages 5 to 17", text: "An average of 60 minutes a day of moderate to vigorous activity across the week." },
  { name: "Adults", text: "At least 150 to 300 minutes of moderate activity a week, or 75 to 150 minutes of vigorous activity." },
  { name: "Strength", text: "Muscle strengthening exercise regularly, at every age." },
];

const skills = [
  { name: "Speed", text: "Short sprints and quick first steps." },
  { name: "Agility", text: "Changing direction while staying balanced, with ladder and cone drills." },
  { name: "Coordination", text: "Throwing, catching and timing the racket to the ball." },
  { name: "Endurance", text: "Keeping your quality through long rallies and long matches." },
  { name: "Strength", text: "Legs and trunk give power; shoulder exercises help protect the arm." },
  { name: "Mobility", text: "Moving freely through hips, back and shoulders." },
];

const safety = [
  { name: "Warm up", text: "5 to 10 minutes of light running, joint movement and easy hitting." },
  { name: "Increase slowly", text: "Add time and intensity a little at a time." },
  { name: "Rest and sleep", text: "Your body adapts between sessions, so leave days to recover." },
  { name: "Heat", text: "In summer, play in the morning or evening, drink often and take shade breaks." },
  { name: "Pain", text: "Stop if something hurts, and see a doctor if it does not go away." },
];

export default function Fitness() {
  return (
    <main>
      <PageHead kicker="Fitness & health" title="Fitness and health" text="Sport builds the body and the mind. Here is what to aim for and how to stay safe." />
      <Section title="How much activity you need" intro="These are the World Health Organization guidelines from 2020.">
        <Rows items={amounts} />
        <p className="intro">
          <a href="https://www.who.int/europe/news-room/fact-sheets/item/physical-activity" target="_blank" rel="noopener noreferrer">
            Read the World Health Organization fact sheet
          </a>
        </p>
      </Section>
      <Section title="Physical skills racket players train"><Rows items={skills} /></Section>
      <Section title="Train safely"><Rows items={safety} /></Section>
    </main>
  );
}
