import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { coach } from "./site";
import Social from "./Social";

export const metadata: Metadata = {
  title: "Louay Mzoughi | Tennis coach in Sahline, Monastir",
  description: "Tennis and badminton lessons with a certified coach in Sahline, Monastir, Tunisia.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <header className="top">
          <div className="wrap top-inner">
            <Link className="brand" href="/">
              <span className="brand-mark" aria-hidden="true" />
              {coach.name}
            </Link>
            <nav aria-label="Main">
              <Link href="/coach/">Coach</Link>
            <Link href="/tennis/">Tennis</Link>
              <Link href="/badminton/">Badminton</Link>
              <Link href="/fitness/">Fitness</Link>
              <Link className="nav-cta" href="/#contact">Book a lesson</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-foot">
          <div className="wrap foot-inner">
            <div>
              <p className="foot-name">{coach.name}</p>
              <p className="foot-sub">{coach.role}</p>
              <p className="foot-sub"><a href={`https://wa.me/${coach.whatsapp}`}>{coach.phone}</a> · <a href={`mailto:${coach.email}`}>{coach.email}</a></p>
              <p className="foot-sub">{coach.location}</p>
            </div>
            <Social />
          </div>
          <div className="wrap foot-base">© {new Date().getFullYear()} {coach.name}</div>
        </footer>
      </body>
    </html>
  );
}
