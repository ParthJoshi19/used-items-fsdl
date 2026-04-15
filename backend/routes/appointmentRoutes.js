const express = require("express");
const { body } = require("express-validator");
const {
  bookAppointment,
  getBuyerAppointments,
  getSellerAppointments,
  updateAppointmentStatus,
} = require("../controllers/appointmentController");
const { authorizeUser } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.post(
  "/",
  authorizeUser,
  authorizeRoles("buyer"),
  [
    body("itemId").isMongoId().withMessage("Valid itemId is required"),
    body("appointmentDate").isISO8601().withMessage("Valid appointmentDate is required"),
    body("appointmentTime").trim().notEmpty().withMessage("appointmentTime is required"),
    body("notes").optional().isString(),
  ],
  validateRequest,
  bookAppointment
);

router.get("/buyer", authorizeUser, authorizeRoles("buyer"), getBuyerAppointments);
router.get("/seller", authorizeUser, authorizeRoles("seller"), getSellerAppointments);

router.put(
  "/:id",
  authorizeUser,
  authorizeRoles("seller", "admin"),
  [body("status").isIn(["pending", "accepted", "rejected", "completed"]).withMessage("Invalid status")],
  validateRequest,
  updateAppointmentStatus
);

module.exports = router;
