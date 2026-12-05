import { Link } from "react-router-dom";
import { CalendarDays, MapPin, ArrowUpRight } from "lucide-react";

function EventCard({ event, onDelete }) {
  const eventDate = new Date(event.date + "T00:00:00");
  return (
    <article className="event-card">
      <div className="event-image-wrap">
        <img src={event.image || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900"} alt={event.title} />
        <span className="image-tag">FEATURED EVENT</span>
      </div>
      <div className="event-content">
        <div className="event-meta"><span><CalendarDays size={15} /> {eventDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span></div>
        <h3>{event.title}</h3>
        <p className="event-description">{event.description}</p>
        <div className="event-location"><MapPin size={15} /> {event.venue}</div>
        <div className="event-bottom">
          <div><small>Tickets from</small><strong>₹{event.price}</strong></div>
          <div className="card-actions">
            <Link className="book-link" to={`/book/${event._id}`}>Book now <ArrowUpRight size={16} /></Link>
            {onDelete && <button className="delete-link" onClick={() => onDelete(event._id)}>Delete</button>}
          </div>
        </div>
        <small className="available">{event.availableTickets} tickets available</small>
      </div>
    </article>
  );
}

export default EventCard;
