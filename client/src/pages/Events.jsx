import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import { Plus, X } from "lucide-react";

const API = "http://localhost:5000/api";
const emptyForm = { title: "", description: "", date: "", venue: "", price: "", availableTickets: "", image: "" };

function Events() {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const loadEvents = () => {
    fetch(`${API}/events`).then(res => res.json()).then(setEvents)
      .catch(() => setMessage("Cannot connect to server. Start the backend first."));
  };

  useEffect(() => { loadEvents(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addEvent = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not add event");
      setMessage("Event added successfully!");
      setForm(emptyForm);
      setShowForm(false);
      loadEvents();
    } catch (error) { setMessage(error.message); }
  };

  const deleteEvent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      const res = await fetch(`${API}/events/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete event");
      setMessage("Event deleted.");
      loadEvents();
    } catch (error) { setMessage(error.message); }
  };

  return (
    <main className="page-shell">
      <div className="page-title-row">
        <div><div className="eyebrow dark">FIND YOUR SOMETHING SPECIAL</div><h1>Explore events<span className="dot">.</span></h1><p>From big nights out to new ideas, there's something for everyone.</p></div>
        <button className="primary-button" onClick={() => setShowForm(!showForm)}>{showForm ? <X size={17} /> : <Plus size={17} />} {showForm ? "Close form" : "Add new event"}</button>
      </div>

      {message && <div className="notice">{message}<button onClick={() => setMessage("")}>×</button></div>}

      {showForm && <form className="admin-form" onSubmit={addEvent}>
        <h2>Add a new event</h2>
        <div className="form-grid">
          <label>Event name<input name="title" value={form.title} onChange={handleChange} required /></label>
          <label>Date<input type="date" name="date" value={form.date} onChange={handleChange} required /></label>
          <label>Venue<input name="venue" value={form.venue} onChange={handleChange} required /></label>
          <label>Ticket price (₹)<input type="number" min="0" name="price" value={form.price} onChange={handleChange} required /></label>
          <label>Available tickets<input type="number" min="0" name="availableTickets" value={form.availableTickets} onChange={handleChange} required /></label>
          <label>Image URL (optional)<input name="image" value={form.image} onChange={handleChange} placeholder="https://..." /></label>
          <label className="full-field">Description<textarea name="description" value={form.description} onChange={handleChange} required rows="3" /></label>
        </div>
        <button className="primary-button" type="submit">Save event</button>
      </form>}

      <div className="event-grid">
        {events.map(event => <EventCard key={event._id} event={event} onDelete={deleteEvent} />)}
      </div>
      {events.length === 0 && <div className="empty">No events found yet. Add your first event above.</div>}
    </main>
  );
}

export default Events;
