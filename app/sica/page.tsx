import type { Metadata } from "next";
import { SicaPreview } from "@/components/sica-preview";
import "./sica.css";

const title = "Sica — Your conversations. Your world.";
const description = "Direct messages, invite-only Matrix channels, and world headlines in a focused iOS app by Eightbits.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "https://sica.eightbits.us" },
  openGraph: { title, description, url: "https://sica.eightbits.us", images: [{ url: "https://sica.eightbits.us/sica/serpent.png", alt: "Sica serpent" }] },
  twitter: { card: "summary", title, description, images: ["https://sica.eightbits.us/sica/serpent.png"] },
  icons: { icon: "/sica/serpent.png" },
};

export default function SicaPage() {
  return <main className="sica-site">
    <header className="sica-header"><a className="sica-wordmark" href="#top">SICA</a><nav aria-label="Sica navigation"><a href="#experience">The experience</a><a href="mailto:hello@eightbits.us?subject=Sica">Get in touch</a></nav></header>
    <section className="sica-hero" id="top">
      <div><p className="sica-eyebrow">A little closer to what matters</p><h1>Your conversations.<br /><em>Your world.</em></h1><p className="sica-lead">The people you talk to. The stories you follow. Sica brings them together in a calm, focused space on your phone.</p><a className="sica-button" href="#experience">Discover Sica</a><p className="sica-release">Built for iOS · In development</p></div>
      <div className="sica-emblem"><img src="/sica/serpent.png" alt="Sica’s Illyrian-inspired serpent emblem" width="141" height="300" /><span>SICA</span></div>
    </section>
    <section className="sica-experience" id="experience"><div className="sica-experience-copy"><p className="sica-eyebrow">Connection, with intention</p><h2>Room for the conversations that count.</h2><p>Find people on your Matrix homeserver and start a direct conversation. Create an invite-only channel for your group, accept invitations, and pick up where you left off.</p><p>Sign in with your Boria account or create one in the app.</p></div><SicaPreview /></section>
    <section className="sica-features"><article><span className="sica-eyebrow">Messages</span><h2>Make it personal.</h2><p>Direct chats and channels keep your conversations close, with message previews, unread counts, and invitations in one place.</p></article><article><span className="sica-eyebrow">News</span><h2>Choose your perspective.</h2><p>Follow headlines from sources including BBC News, The Guardian, and NPR. Choose your mix, filter by publisher, and open the full story at its source.</p></article></section>
    <section className="sica-note"><h2>A clear starting point.</h2><p>Sica currently supports unencrypted text conversations. End-to-end encrypted chats and media messaging are not supported. The app is in development; public download availability will be announced here.</p><a href="mailto:hello@eightbits.us?subject=Sica">Contact us about Sica</a></section>
    <footer className="sica-footer"><a className="sica-wordmark" href="#top">SICA</a><p>Made by <a href="https://www.eightbits.us">Eightbits</a></p><nav className="sica-footer-links" aria-label="Support and legal"><a href="https://sica.eightbits.us/terms">Terms</a><a href="https://sica.eightbits.us/privacy">Privacy</a><a href="mailto:hello@eightbits.us?subject=Sica%20support">Support</a></nav></footer>
  </main>;
}
