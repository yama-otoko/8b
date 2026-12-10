import { BatteryFull, Hash, MessagesSquare, Newspaper, Search, Signal, Wifi } from "lucide-react";

const conversations = [
  { initials: "MK", name: "Mira Kola", message: "See you in the morning.", time: "9:41", unread: 2 },
  { initials: "AD", name: "Arben Deda", message: "That sounds like a plan.", time: "9:30", unread: 0 },
  { initials: "EL", name: "Elira Leka", message: "Thanks for the update!", time: "Yesterday", unread: 0 },
];

// Mirrors MainShell, RoomsScreen (direct), RoomRow, and nativeTabOptions in sica-app.
// Static product preview with fictional conversations, not live account data.
export function SicaPreview() {
  return (
    <figure className="sica-preview">
      <div className="sica-app-screen" role="img" aria-label="Sica DMs screen with sample conversations, search, new message action, and Channels, DMs, News, and Actors tabs">
        <div aria-hidden="true">
          <div className="sica-app-status"><span>9:41</span><div><Signal size={15} /><Wifi size={15} /><BatteryFull size={21} /></div></div>
          <div className="sica-app-header"><div className="sica-app-brand"><img src="/sica/serpent.png" alt="" width="18" height="29" /><span>SICA</span></div><span className="sica-app-profile">A</span></div>
          <div className="sica-app-intro">
            <div className="sica-app-kicker"><span>/ 01 — YOUR NETWORK</span><span className="sica-app-sync"><i />SYNC ACTIVE</span></div>
            <div className="sica-app-title">DMs</div>
            <span className="sica-app-new">＋ NEW MESSAGE</span>
            <div className="sica-app-search"><Search size={20} /><span>Search direct messages</span></div>
          </div>
          <div className="sica-app-rooms">
            {conversations.map((room) => <div className="sica-app-room" key={room.name}>
              <span className="sica-app-avatar">{room.initials}</span>
              <div className="sica-app-room-copy"><div><strong>{room.name}</strong><span className="sica-app-time">{room.time}</span></div><div><p>{room.message}</p>{room.unread > 0 && <span className="sica-app-badge">{room.unread}</span>}</div></div>
            </div>)}
          </div>
          <div className="sica-app-bottom"><div className="sica-app-tabs">
            <span><Hash size={23} /><span>Channels</span></span>
            <span className="sica-app-tab-active"><MessagesSquare size={23} /><span>DMs</span></span>
            <span><Newspaper size={23} /><span>News</span></span>
            <span><img src="/sica/actors.png" alt="" width="23" height="23" /><span>Actors</span></span>
          </div><div className="sica-app-home-indicator" /></div>
        </div>
      </div>
      <figcaption className="sica-preview-caption">App interface · Sample conversations</figcaption>
    </figure>
  );
}
