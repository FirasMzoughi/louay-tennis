import { coach } from "./site";

const links = [
  { name: "WhatsApp", url: coach.whatsapp && `https://wa.me/${coach.whatsapp}` },
  { name: "YouTube", url: coach.youtube },
  { name: "LinkedIn", url: coach.linkedin },
  { name: "Instagram", url: coach.instagram },
  { name: "Facebook", url: coach.facebook },
];

export default function Social() {
  return (
    <ul className="social">
      {links.map(({ name, url }) => (
        <li key={name}>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer">{name}</a>
          ) : (
            <span>{name} (coming soon)</span>
          )}
        </li>
      ))}
    </ul>
  );
}
