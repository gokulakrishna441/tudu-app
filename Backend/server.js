require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

/* =========================
   MIDDLEWARE (ORDER MATTERS)
========================= */

// JSON & Cookies
app.use(express.json());
app.use(cookieParser());

// ✅ CORS — MUST BE BEFORE ROUTES
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Logger (debug)
app.use((req, res, next) => {
  console.log("➡️ Request received:", req.method, req.url);
  next();
});

/* =========================
   ROUTES
========================= */

app.use("/auth", require("./routes/auth"));
app.use("/admin", require("./routes/admin"));
app.use("/customers", require("./routes/customer"));


/* =========================
   DB
========================= */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(console.error);

/* =========================
   TEST ROUTE
========================= */

app.get("/", (req, res) => {
  res.send("Backend running");
});

/* =========================
   SERVER
========================= */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
