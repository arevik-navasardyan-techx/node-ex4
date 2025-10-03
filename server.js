const config = require("./config");
const cookieParser = require("cookie-parser");
const express = require("express");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/error");

const guestsRoutes = require("./routes/guests.routes");
const roomsRoutes = require("./routes/rooms.routes");
const bookingsRoutes = require("./routes/bookings.routes");
const auth = require("./routes/auth.routes");

const app = express();
app.use(express.json());
app.use(logger);
app.use(cookieParser());

app.use("/api/guests", guestsRoutes);
app.use("/api/rooms", roomsRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/login", auth);
app.use("/signup", auth);

app.use(errorHandler);

app.listen(config.port, () =>
  console.log("Server running on http://localhost:3000")
);
