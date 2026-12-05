import Event from "../model/Event.js";

// Get all events
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Could not get events" });
  }
};

// Add a new event
export const addEvent = async (req, res) => {
  try {
    const { title, description, date, venue, price, availableTickets, image } = req.body;
    if (!title || !description || !date || !venue || price === undefined || availableTickets === undefined) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const event = await Event.create({
      title, description, date, venue,
      price: Number(price),
      availableTickets: Number(availableTickets),
      image: image || ""
    });
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: "Could not add event" });
  }
};

// Delete an event
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Could not delete event" });
  }
};
