import Link from "next/link";
import type { ReactNode } from "react";
import CourtLines from "./CourtLines";

export type Item = { name: string; text: string };

export function Rows({ items }: { items: readonly Item[] }) {
  return (
    <ul className="programs">
      {items.map((i) => (
        <li key={i.name}>
          <h3>{i.name}</h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Section({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="block wrap">
      <div className="block-head">
        <h2>{title}</h2>
        {intro && <p className="intro">{intro}</p>}
      </div>
      {children}
    </section>
  );
}

export function PageHead({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <div className="hero inner-hero">
      <div className="hero-lines" aria-hidden="true"><CourtLines /></div>
      <div className="wrap page-head">
        <p className="place"><span className="dot" aria-hidden="true" />{kicker}</p>
        <h1>{title}</h1>
        <p className="lede">{text}</p>
        <Link className="button" href="/#contact">Book a lesson</Link>
      </div>
    </div>
  );
}
