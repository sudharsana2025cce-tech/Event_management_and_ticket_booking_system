import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarCheck, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";

const API = "http://localhost:5000/api";

function Home() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/events`)
      .then(res => {
        if (!res.ok) throw new Error("Could not load events");
        return res.json();
      })
      .then(data => setEvents(data.slice(0, 3)))
      .catch(() => setError("Please start the backend and connect MongoDB to see events."));
  }, []);

  return (
    <main>
      <section className="hero">
        <div className="hero-glow"></div>
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15} /> YOUR NEXT GREAT EXPERIENCE STARTS HERE</div>
          <h1>Make plans.<br /><span>Make memories.</span></h1>
          <p>Discover experiences worth stepping out for. Find your next favourite event and save your spot in just a few clicks.</p>
          <div className="hero-actions">
            <Link to="/events" className="primary-button">Explore events <ArrowUpRight size={18} /></Link>
            <span className="trust-note"><ShieldCheck size={16} /> Easy & simple booking</span>
          </div>
          <div className="hero-stats">
            <div><strong>01</strong><span>Discover</span></div>
            <div><strong>02</strong><span>Book tickets</span></div>
            <div><strong>03</strong><span>Enjoy the day</span></div>
          </div>
        </div>
        <div className="hero-art">
          <img src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1100" alt="Crowd enjoying a live event" />
          <div className="floating-card"><span className="live-dot"></span><div><b>Good times ahead</b><small>Your next story is waiting</small></div><CalendarCheck size={23} /></div>
          <div className="hero-sticker">LET'S<br />GO!</div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><div className="eyebrow dark">HANDPICKED FOR YOU</div><h2>Events to look forward to<span className="dot">.</span></h2></div>
          <Link to="/events" className="text-link">View all events <ArrowUpRight size={17} /></Link>
        </div>
        {error && <p className="notice">{error}</p>}
        <div className="event-grid">
          {events.map(event => <EventCard key={event._id} event={event} />)}
        </div>
        {!error && events.length === 0 && <p className="empty">Loading events...</p>}
      </section>
      <section className="bottom-banner"><div><span className="eyebrow">DON'T MISS OUT</span><h2>Your next favourite memory is one ticket away.</h2></div><Link to="/events" className="primary-button">Find your event <ArrowUpRight size={18} /></Link></section>
    </main>
  );
}

export default Home;
