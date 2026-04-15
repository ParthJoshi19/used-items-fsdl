const Favorite = require("../models/Favorite");
const asyncHandler = require("../utils/asyncHandler");

const addFavorite = asyncHandler(async (req, res) => {
  const { itemId } = req.body;

  const favorite = await Favorite.create({
    userId: req.user._id,
    itemId,
  });

  res.status(201).json({ success: true, data: favorite });
});

const removeFavorite = asyncHandler(async (req, res) => {
  const favorite = await Favorite.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!favorite) {
    res.status(404);
    throw new Error("Favorite not found");
  }

  await favorite.deleteOne();

  res.status(200).json({ success: true, message: "Favorite removed" });
});

const getFavorites = asyncHandler(async (req, res) => {
  const favorites = await Favorite.find({ userId: req.user._id })
    .populate({
      path: "itemId",
      populate: { path: "sellerId", select: "name email phone" },
    })
    .sort("-createdAt");

  res.status(200).json({ success: true, data: favorites });
});

module.exports = {
  addFavorite,
  removeFavorite,
  getFavorites,
};
