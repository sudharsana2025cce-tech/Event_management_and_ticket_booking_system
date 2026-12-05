import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Events from "./pages/Events";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/book/:id" element={<Booking />} />
        <Route path="/bookings" element={<MyBookings />} />
      </Routes>
      <footer className="footer">© 2026 Eventify · Made for unforgettable moments</footer>
    </>
  );
}

export default App;
