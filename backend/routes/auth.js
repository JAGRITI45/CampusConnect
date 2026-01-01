const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

console.log("🔥 AUTH.JS FILE LOADED");

// TEST ROUTE
router.get("/test", (req, res) => {
  res.send("AUTH TEST WORKING");
});

// REGISTER ROUTE
router.post("/register", (req, res) => {
  console.log("🔥 REGISTER ROUTE HIT");
  res.json({ message: "REGISTER ROUTE WORKING" });
});

// LOGIN ROUTE
router.post("/login", (req, res) => {
  res.json({ message: "LOGIN ROUTE WORKING" });
});

module.exports = router;
