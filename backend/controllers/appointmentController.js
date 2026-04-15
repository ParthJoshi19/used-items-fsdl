const Appointment = require("../models/Appointment");
const Item = require("../models/Item");
const asyncHandler = require("../utils/asyncHandler");

const bookAppointment = asyncHandler(async (req, res) => {
  const { itemId, appointmentDate, appointmentTime, notes } = req.body;

  const item = await Item.findById(itemId);
  if (!item) {
    res.status(404);
    throw new Error("Item not found");
  }

  if (item.status !== "approved") {
    res.status(400);
    throw new Error("You can only book approved listings");
  }

  const appointment = await Appointment.create({
    itemId,
    buyerId: req.user._id,
    sellerId: item.sellerId,
    appointmentDate,
    appointmentTime,
    notes,
  });

  res.status(201).json({ success: true, data: appointment });
});

const getBuyerAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({ buyerId: req.user._id })
    .populate("itemId", "title price location images")
    .populate("sellerId", "name email phone")
    .sort("-createdAt");

  res.status(200).json({ success: true, data: appointments });
});

const getSellerAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({ sellerId: req.user._id })
    .populate("itemId", "title price location images")
    .populate("buyerId", "name email phone")
    .sort("-createdAt");

  res.status(200).json({ success: true, data: appointments });
});

const updateAppointmentStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) {
    res.status(404);
    throw new Error("Appointment not found");
  }

  const isSeller = appointment.sellerId.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";

  if (!isSeller && !isAdmin) {
    res.status(403);
    throw new Error("Not allowed to update this appointment");
  }

  appointment.status = status;
  await appointment.save();

  res.status(200).json({ success: true, data: appointment });
});

module.exports = {
  bookAppointment,
  getBuyerAppointments,
  getSellerAppointments,
  updateAppointmentStatus,
};
