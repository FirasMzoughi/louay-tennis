"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/coach/", label: "Coach" },
  { href: "/tennis/", label: "Tennis" },
  { href: "/badminton/", label: "Badminton" },
  { href: "/fitness/", label: "Fitness" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className={`burger${open ? " is-open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
      </button>
      <nav className={open ? "open" : ""} aria-label="Main" onClick={close}>
        {links.map((l) => (
          <Link key={l.href} href={l.href}>{l.label}</Link>
        ))}
        <Link className="nav-cta" href="/#contact">Book a lesson</Link>
      </nav>
    </>
  );
}
