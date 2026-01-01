const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

// 🔥 SERVE FRONTEND FILES
app.use(express.static(path.join(__dirname, "../frontend")));

// 🔥 API ROUTES
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

// 🔥 TEST LOG
app.get("/test", (req, res) => {
  res.send("Backend working ✅");
});

app.listen(5000, () => {
  console.log("🔥 SERVER STARTED ON 5000");
});

