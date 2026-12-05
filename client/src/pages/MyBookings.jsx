import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CalendarDays, MapPin, Ticket } from "lucide-react";

const API = "http://localhost:5000/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");
  const location = useLocation();

  useEffect(() => {
    fetch(`${API}/bookings`).then(res => {
      if (!res.ok) throw new Error("Could not load bookings");
      return res.json();
    }).then(setBookings).catch(() => setError("Please start the backend and connect MongoDB."));
  }, []);

  return (
    <main className="page-shell">
      <div className="eyebrow dark">YOUR PLANS, ALL IN ONE PLACE</div>
      <h1>My bookings<span className="dot">.</span></h1>
      <p className="page-subtitle">Here are the tickets booked through this demo application.</p>
      {location.state?.success && <div className="success-message">✓ {location.state.success}</div>}
      {error && <div className="notice">{error}</div>}
      <div className="booking-list">
        {bookings.map(item => (
          <article className="booking-item" key={item._id}>
            <div className="booking-ticket-icon"><Ticket size={24} /></div>
            <div className="booking-info"><h3>{item.event?.title || "Event no longer available"}</h3><p>{item.customerName} · {item.email}</p>
              <div className="booking-details">{item.event && <span><MapPin size={14} /> {item.event.venue}</span>}<span><CalendarDays size={14} /> {item.event?.date || "—"}</span></div>
            </div>
            <div className="booking-price"><strong>₹{item.totalAmount}</strong><small>{item.tickets} ticket(s)</small></div>
          </article>
        ))}
      </div>
      {!error && bookings.length === 0 && <div className="empty">No bookings yet. Explore events and book your first ticket!</div>}
    </main>
  );
}

export default MyBookings;
