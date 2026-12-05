import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  date: { type: String, required: true },
  venue: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  availableTickets: { type: Number, required: true, min: 0 },
  image: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Event", eventSchema);
