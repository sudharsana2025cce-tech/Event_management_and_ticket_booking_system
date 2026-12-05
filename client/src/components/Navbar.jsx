import { Link, NavLink } from "react-router-dom";
import { Ticket } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-icon"><Ticket size={19} /></span> eventify<span className="dot">.</span></Link>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/events">Explore Events</NavLink>
        <NavLink to="/bookings">My Bookings</NavLink>
      </nav>
      <Link to="/events" className="nav-button">Find an event ↗</Link>
    </header>
  );
}

export default Navbar;
