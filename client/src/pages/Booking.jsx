import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { CalendarDays, MapPin, Ticket } from "lucide-react";

const API = "http://localhost:5000/api";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [form, setForm] = useState({ customerName: "", email: "", tickets: 1 });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`${API}/events`).then(res => res.json())
      .then(data => setEvent(data.find(item => item._id === id)))
      .catch(() => setMessage("Cannot connect to server."));
  }, [id]);

  const total = event ? event.price * Number(form.tickets) : 0;

  const submitBooking = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, eventId: id, tickets: Number(form.tickets) })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Booking failed");
      navigate("/bookings", { state: { success: "Your tickets have been booked successfully!" } });
    } catch (error) { setMessage(error.message); }
  };

  if (!event) return <main className="page-shell"><p>{message || "Loading event..."}</p><Link to="/events" className="text-link">Back to events</Link></main>;

  return (
    <main className="page-shell booking-layout">
      <div className="booking-intro"><div className="eyebrow dark">SAVE YOUR SPOT</div><h1>Almost there<span className="dot">.</span></h1><p>Fill in your details and get ready for a great experience.</p>
        <img className="booking-image" src={event.image || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900"} alt={event.title} />
        <h2>{event.title}</h2><p>{event.description}</p>
        <div className="detail-line"><CalendarDays size={17} /> {new Date(event.date + "T00:00:00").toLocaleDateString("en-IN", { dateStyle: "long" })}</div>
        <div className="detail-line"><MapPin size={17} /> {event.venue}</div>
      </div>
      <form className="booking-form" onSubmit={submitBooking}>
        <div className="form-heading"><Ticket size={22} /><div><h2>Book your tickets</h2><p>It only takes a minute.</p></div></div>
        <label>Full name<input value={form.customerName} onChange={e => setForm({ ...form, customerName: e.target.value })} placeholder="Enter your name" required /></label>
        <label>Email address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required /></label>
        <label>Number of tickets<select value={form.tickets} onChange={e => setForm({ ...form, tickets: e.target.value })}>{Array.from({ length: Math.min(10, event.availableTickets) }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i === 0 ? "ticket" : "tickets"}</option>)}</select></label>
        <div className="price-summary"><span>Price per ticket</span><b>₹{event.price}</b><span>Number of tickets</span><b>{form.tickets}</b><div className="total-row"><span>Total amount</span><strong>₹{total}</strong></div></div>
        {message && <p className="form-error">{message}</p>}
        <button className="primary-button wide-button" type="submit" disabled={event.availableTickets < 1}>Confirm booking ↗</button>
        <small className="safe-note">Demo project · No online payment is collected</small>
      </form>
    </main>
  );
}

export default Booking;
