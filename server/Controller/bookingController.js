import Booking from "../model/Booking.js";
import Event from "../model/Event.js";

// Create a ticket booking
export const createBooking = async (req, res) => {
  try {
    const { customerName, email, eventId, tickets } = req.body;
    const ticketCount = Number(tickets);

    if (!customerName || !email || !eventId || !Number.isInteger(ticketCount) || ticketCount < 1) {
      return res.status(400).json({ message: "Enter valid booking details" });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (event.availableTickets < ticketCount) {
      return res.status(400).json({ message: "Not enough tickets available" });
    }

    const totalAmount = event.price * ticketCount;
    const booking = await Booking.create({
      customerName, email, event: eventId, tickets: ticketCount, totalAmount
    });

    event.availableTickets -= ticketCount;
    await event.save();

    const savedBooking = await Booking.findById(booking._id).populate("event");
    res.status(201).json(savedBooking);
  } catch (error) {
    res.status(500).json({ message: "Could not complete booking" });
  }
};

// Get all bookings
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("event").sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Could not get bookings" });
  }
};
