// Force DNS servers (helps in some SRV issues)
require("dns").setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const recipeRoutes = require("./routes/recipeRoutes");

const app = express();
const PORT = 5000; // direct port

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/recipes", recipeRoutes);

// Health route
app.get("/", (req, res) => {
  res.send("🚀 Server is running...");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", time: new Date() });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});