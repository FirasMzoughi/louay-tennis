import Link from "next/link";
import { Rows, Section } from "./blocks";
import ContactForm from "./ContactForm";
import Court from "./Court";
import CourtLines from "./CourtLines";
import Social from "./Social";
import { benefits, coach, faq, programs, session } from "./site";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="place"><span className="dot" aria-hidden="true" />Sahline, Monastir, Tunisia</p>
            <h1>Tennis lessons in Sahline</h1>
            <p className="lede">
              Learn with {coach.name}, a certified tennis coach and sports teacher. Tennis,
              badminton and fitness for children, teens and adults.
            </p>
            <div className="hero-cta">
              <a className="button" href="#contact">Book a lesson</a>
              <a className="textlink" href="#lessons">See the lessons</a>
            </div>
          </div>
          <figure className="hero-photo">
            <div className="hero-lines" aria-hidden="true"><CourtLines /></div>
            <img src={coach.photo} alt={`Coach ${coach.name} holding a tennis racket`} width={570} height={570} />
            <figcaption>{coach.title}</figcaption>
          </figure>
        </div>
      </section>

      <section className="block wrap game" aria-labelledby="game-title">
        <div className="block-head"><h2 id="game-title">Work on every part of your game</h2></div>
        <Court />
      </section>

      <section id="lessons" className="block wrap">
        <div className="block-head"><h2>Lessons</h2></div>
        <Rows items={programs} />
        <p className="lessons-more">
          Learn more: <Link href="/tennis/">tennis</Link>, <Link href="/badminton/">badminton</Link> and{" "}
          <Link href="/fitness/">fitness and health</Link>.
        </p>
      </section>

      <Section title="Why play sport">
        <Rows items={benefits} />
      </Section>

      <Section title="Inside a one hour session" intro="An example plan. Each session changes with age and level.">
        <ol className="steps">
          {session.map((step) => (
            <li key={step.name}>
              <strong>{step.time}</strong>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Common questions">
        {faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </Section>

      <section id="about" className="about block">
        <div className="wrap split">
          <div className="block-head"><h2>About Louay</h2></div>
          <div>
            <p>
              Louay Mzoughi is a physical education and sports teacher, a 2nd degree certified
              tennis coach and a badminton coach based in Sahline.
            </p>
            <p>
              His lessons combine sound technique with physical preparation, at a pace that
              suits each player.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="wrap split">
        <div>
          <div className="block-head"><h2>Book a lesson</h2></div>
          <p>Say who the lesson is for and when you can play, and I will reply with times and prices.</p>
          <p className="book-meta">{coach.location}</p>
          <Social />
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
