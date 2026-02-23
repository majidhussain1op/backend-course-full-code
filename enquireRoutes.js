const express = require("express");
const router = express.Router();
const Enquire = require("../../models/enquiryModels");

// GET all users
router.get("/collegeDbs-get", async (req, res) => {
  try {
    const data = await Enquire.find();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create user
router.post("/collegeDbs-insert", async (req, res) => {
  try {
    const user = new Enquire(req.body);
    await user.save();
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update user
router.put("/collegeDbs-update/:id", async (req, res) => {
  try {
    const user = await Enquire.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // Return the updated document
    });
    res.status(200).json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE user
router.delete("/collegeDbs-delete/:id", async (req, res) => {
  try {
    await Enquire.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
