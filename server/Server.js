
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";

import eventRoutes from "./Routes/eventRoutes.js";
import bookingRoutes from "./Routes/bookingRoutes.js";
import Event from "./model/Event.js";

// Load environment variables FIRST
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());``

app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);

const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
};

startServer();
