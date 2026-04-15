const mongoose = require("mongoose");
const Item = require("../models/Item");
const asyncHandler = require("../utils/asyncHandler");

const createItem = asyncHandler(async (req, res) => {
  const item = await Item.create({
    ...req.body,
    sellerId: req.user._id,
    status: "pending",
  });

  res.status(201).json({ success: true, data: item });
});

const getItems = asyncHandler(async (req, res) => {
  const { category, minPrice, maxPrice, location, keyword, page = 1, limit = 10, sort = "-createdAt" } = req.query;

  const filter = {};

  if (!req.user || req.user.role === "buyer") {
    filter.status = "approved";
  }

  if (category) {
    filter.category = category;
  }

  if (location) {
    filter.location = { $regex: location, $options: "i" };
  }

  if (keyword) {
    filter.$or = [
      { title: { $regex: keyword, $options: "i" } },
      { description: { $regex: keyword, $options: "i" } },
    ];
  }

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    Item.find(filter)
      .populate("sellerId", "name email phone")
      .sort(sort)
      .skip(skip)
      .limit(Number(limit)),
    Item.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: items,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit)),
    },
  });
});

const getItemById = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400);
    throw new Error("Invalid item id");
  }

  const item = await Item.findById(req.params.id).populate("sellerId", "name email phone");

  if (!item) {
    res.status(404);
    throw new Error("Item not found");
  }

  res.status(200).json({ success: true, data: item });
});

const updateItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) {
    res.status(404);
    throw new Error("Item not found");
  }

  const isOwner = item.sellerId.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    res.status(403);
    throw new Error("Not allowed to update this item");
  }

  Object.assign(item, req.body);

  if (!isAdmin) {
    item.status = "pending";
  }

  await item.save();

  res.status(200).json({ success: true, data: item });
});

const deleteItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) {
    res.status(404);
    throw new Error("Item not found");
  }

  const isOwner = item.sellerId.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    res.status(403);
    throw new Error("Not allowed to delete this item");
  }

  await item.deleteOne();

  res.status(200).json({ success: true, message: "Item deleted" });
});

module.exports = {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
};
