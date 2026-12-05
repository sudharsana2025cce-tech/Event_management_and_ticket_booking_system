import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  customerName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
  tickets: { type: Number, required: true, min: 1 },
  totalAmount: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
