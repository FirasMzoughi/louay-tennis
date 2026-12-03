"use client";

import { useState, type FormEvent } from "react";
import { coach, programs } from "./site";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = `Hello ${coach.name}, my name is ${data.get("name")}. I am interested in: ${data.get("program")}. ${data.get("note") ?? ""}`.trim();

    if (coach.whatsapp) {
      window.open(`https://wa.me/${coach.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
      setStatus("WhatsApp opened. Press send there to deliver your message.");
    } else if (coach.email) {
      window.location.href = `mailto:${coach.email}?subject=${encodeURIComponent("Lesson request")}&body=${encodeURIComponent(message)}`;
      setStatus("Your email app should open. Press send there to deliver your message.");
    } else {
      try {
        await navigator.clipboard.writeText(message);
        setStatus("Message copied. Paste it in a message to Louay.");
      } catch {
        setStatus(`Copy this message and send it to Louay: ${message}`);
      }
    }
  }

  const action = coach.whatsapp ? "Send on WhatsApp" : coach.email ? "Send by email" : "Copy message";

  return (
    <form onSubmit={onSubmit}>
      <label>
        Your name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Lesson
        <select name="program">
          {programs.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
        </select>
      </label>
      <label>
        Age, level and when you are free
        <textarea name="note" rows={4} />
      </label>
      <button className="button" type="submit">{action}</button>
      <p role="status">{status}</p>
    </form>
  );
}
