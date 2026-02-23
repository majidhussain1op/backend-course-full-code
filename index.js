const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const enquireRoutes = require("./routes/web/enquireRoutes");

const app = express(); // ✅ pehle app banao

// middlewares
app.use(
  cors({
    origin: "http://localhost:5173", // Vite frontend
    credentials: true,
  }),
);
app.use(express.json());

// routes
app.use("/website/api/enquire", enquireRoutes);

// test route (IMPORTANT)
app.get("/test", (req, res) => {
  res.send("Server working fine ✅");
});

const PORT = process.env.PORT || 8080;

// DB + server
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });
