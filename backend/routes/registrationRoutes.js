import express from "express";
import Registration from "../models/registrationModel.js";

const router = express.Router();

// POST: Save registration
router.post("/submit", async (req, res) => {
  try {
    const newRegistration = new Registration(req.body);
    await newRegistration.save();
    res.status(201).json({
      message: "✅ Registration successful!",
      registration: newRegistration,
    });
  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).json({ message: "❌ Failed to save registration" });
  }
});

export default router;
