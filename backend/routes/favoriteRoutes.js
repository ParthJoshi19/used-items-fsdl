const express = require("express");
const { body } = require("express-validator");
const { addFavorite, removeFavorite, getFavorites } = require("../controllers/favoriteController");
const { authorizeUser } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.use(authorizeUser, authorizeRoles("buyer"));

router.get("/", getFavorites);

router.post(
  "/",
  [body("itemId").isMongoId().withMessage("Valid itemId is required")],
  validateRequest,
  addFavorite
);

router.delete("/:id", removeFavorite);

module.exports = router;
