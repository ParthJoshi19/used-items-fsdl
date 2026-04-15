const express = require("express");
const { body } = require("express-validator");
const {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
} = require("../controllers/itemController");
const { authorizeUser } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

const itemValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("category").isIn(["car", "bike", "electronics", "furniture"]).withMessage("Invalid category"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("location").trim().notEmpty().withMessage("Location is required"),
  body("images").optional().isArray().withMessage("Images must be an array"),
];

router.get("/", getItems);
router.get("/:id", getItemById);

router.post(
  "/",
  authorizeUser,
  authorizeRoles("seller"),
  itemValidation,
  validateRequest,
  createItem
);

router.put(
  "/:id",
  authorizeUser,
  authorizeRoles("seller", "admin"),
  itemValidation,
  validateRequest,
  updateItem
);

router.delete("/:id", authorizeUser, authorizeRoles("seller", "admin"), deleteItem);

module.exports = router;
