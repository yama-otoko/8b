import type { ReactNode } from "react";
import "@/app/sica/sica.css";

export function SicaLegal({ title, children }: { title: string; children: ReactNode }) {
  return <main className="sica-site">
    <header className="sica-header"><a className="sica-wordmark" href="https://sica.eightbits.us">SICA</a><nav aria-label="Legal navigation"><a href="https://sica.eightbits.us/terms">Terms</a><a href="https://sica.eightbits.us/privacy">Privacy</a></nav></header>
    <article className="sica-legal">
      <p className="sica-eyebrow">Sica · Legal</p><h1>{title}</h1>
      <p className="sica-legal-date">Draft for launch review · December 10, 2026</p>
      <aside className="sica-legal-draft"><strong>Not yet effective.</strong> This draft describes the current app. Operator identity, launch homeserver, retention periods, processing locations, and privacy contact responsibilities must be confirmed before publication.</aside>
      {children}
    </article>
    <footer className="sica-footer"><a className="sica-wordmark" href="https://sica.eightbits.us">SICA</a><p>Made by <a href="https://www.eightbits.us">Eightbits</a></p><a href="mailto:hello@eightbits.us?subject=Sica">Contact</a></footer>
  </main>;
}
