const dotenv = require("dotenv");
const mongoose = require("mongoose");

const connectDB = require("../config/db");
const User = require("../models/User");
const Item = require("../models/Item");
const Appointment = require("../models/Appointment");
const Favorite = require("../models/Favorite");

dotenv.config();

const userSeed = [
  {
    name: "Aarav Buyer",
    email: "buyer1@example.com",
    password: "Pass@123",
    role: "buyer",
    phone: "9999000011",
  },
  {
    name: "Sanya Seller",
    email: "seller1@example.com",
    password: "Pass@123",
    role: "seller",
    phone: "9999000022",
  },
  {
    name: "Rohan Seller",
    email: "seller2@example.com",
    password: "Pass@123",
    role: "seller",
    phone: "9999000033",
  },
  {
    name: "Platform Admin",
    email: "admin@example.com",
    password: "Pass@123",
    role: "admin",
    phone: "9999000044",
  },
];

const createItemSeed = (sellerOneId, sellerTwoId) => [
  {
    title: "Honda City 2017",
    category: "car",
    description: "Single-owner sedan with service history and insurance valid till next year.",
    price: 620000,
    location: "Pune",
    images: ["https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"],
    sellerId: sellerOneId,
    status: "approved",
  },
  {
    title: "Yamaha FZ V3",
    category: "bike",
    description: "Well-maintained bike, recently serviced, ideal for city rides.",
    price: 89000,
    location: "Mumbai",
    images: ["https://images.unsplash.com/photo-1558981806-ec527fa84c39"],
    sellerId: sellerOneId,
    status: "approved",
  },
  {
    title: "iPhone 13 128GB",
    category: "electronics",
    description: "Excellent condition with original box and charger included.",
    price: 43000,
    location: "Bengaluru",
    images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"],
    sellerId: sellerOneId,
    status: "pending",
  },
  {
    title: "Solid Wood Study Table",
    category: "furniture",
    description: "Spacious study table with drawers, minor scratches on the surface.",
    price: 9500,
    location: "Hyderabad",
    images: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"],
    sellerId: sellerTwoId,
    status: "approved",
  },
  {
    title: "Royal Enfield Classic 350",
    category: "bike",
    description: "Touring-ready motorcycle with new tyres and battery replaced recently.",
    price: 132000,
    location: "Jaipur",
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64"],
    sellerId: sellerTwoId,
    status: "approved",
  },
  {
    title: "Samsung 55-inch 4K TV",
    category: "electronics",
    description: "Smart TV in great condition, wall mount and remote included.",
    price: 29000,
    location: "Delhi",
    images: ["https://images.unsplash.com/photo-1593784991095-a205069470b6"],
    sellerId: sellerTwoId,
    status: "rejected",
  },
];

const importData = async () => {
  await connectDB();

  await Promise.all([
    Appointment.deleteMany({}),
    Favorite.deleteMany({}),
    Item.deleteMany({}),
    User.deleteMany({}),
  ]);

  const users = await User.insertMany(userSeed);

  const sellerOne = users.find((u) => u.email === "seller1@example.com");
  const sellerTwo = users.find((u) => u.email === "seller2@example.com");
  const buyer = users.find((u) => u.email === "buyer1@example.com");

  const itemSeed = createItemSeed(sellerOne._id, sellerTwo._id);
  const items = await Item.insertMany(itemSeed);

  await Favorite.insertMany([
    { userId: buyer._id, itemId: items[0]._id },
    { userId: buyer._id, itemId: items[1]._id },
  ]);

  await Appointment.insertMany([
    {
      itemId: items[0]._id,
      buyerId: buyer._id,
      sellerId: sellerOne._id,
      appointmentDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      appointmentTime: "11:00 AM",
      status: "pending",
      notes: "Interested in test drive.",
    },
    {
      itemId: items[4]._id,
      buyerId: buyer._id,
      sellerId: sellerTwo._id,
      appointmentDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      appointmentTime: "04:30 PM",
      status: "accepted",
      notes: "Will arrive with mechanic.",
    },
  ]);

  console.log("Seed data imported successfully");
  await mongoose.connection.close();
};

const destroyData = async () => {
  await connectDB();

  await Promise.all([
    Appointment.deleteMany({}),
    Favorite.deleteMany({}),
    Item.deleteMany({}),
    User.deleteMany({}),
  ]);

  console.log("Seed data removed successfully");
  await mongoose.connection.close();
};

if (process.argv.includes("--destroy")) {
  destroyData().catch((error) => {
    console.error("Seed destroy failed:", error.message);
    process.exit(1);
  });
} else {
  importData().catch((error) => {
    console.error("Seed import failed:", error.message);
    process.exit(1);
  });
}
