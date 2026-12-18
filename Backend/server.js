const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)    .then(() => {
        console.log("MongoDB Connected");

        app.listen(process.env.PORT || 5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch(err => {
        console.log("MongoDB Connection Error:", err.message);
    });
app.use("/api/rooms", require("./routes/roomRoutes"));

app.get("/", (req, res) => {
    res.send("Hotel Room Booking System Running");
});
app.use("/api/customers", require("./routes/customerRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));