const Item = require("../models/Item");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

const approveListing = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error("Item not found");
  }

  item.status = "approved";
  await item.save();

  res.status(200).json({ success: true, data: item });
});

const rejectListing = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error("Item not found");
  }

  item.status = "rejected";
  await item.save();

  res.status(200).json({ success: true, data: item });
});

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password").sort("-createdAt");
  res.status(200).json({ success: true, data: users });
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  await user.deleteOne();

  res.status(200).json({ success: true, message: "User deleted" });
});

module.exports = {
  approveListing,
  rejectListing,
  getAllUsers,
  deleteUser,
};
