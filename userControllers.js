const Enquire = require("../../models/enquiryModels");

// INSERT
let enquiryInsert = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        message: "Name, Email & Phone number are required",
      });
    }

    const newUser = new Enquire({ name, email, phone, message });
    await newUser.save();

    res.status(201).json({
      status: 1,
      data: newUser,
      message: "Data inserted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// GET
let enquiryGet = async (req, res) => {
  try {
    const data = await Enquire.find();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// DELETE
let enquiryDelete = async (req, res) => {
  try {
    const { id } = req.params;
    await Enquire.findByIdAndDelete(id);
    res.status(200).json({
      message: "Data deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// UPDATE
let enquiryUpdate = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedUser = await Enquire.findByIdAndUpdate(id, req.body, {});

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  enquiryInsert,
  enquiryGet,
  enquiryDelete,
  enquiryUpdate,
};
