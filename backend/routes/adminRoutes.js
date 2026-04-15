const express = require("express");
const { approveListing, rejectListing, getAllUsers, deleteUser } = require("../controllers/adminController");
const { authorizeUser } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(authorizeUser, authorizeRoles("admin"));

router.put("/items/:id/approve", approveListing);
router.put("/items/:id/reject", rejectListing);
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);

module.exports = router;
