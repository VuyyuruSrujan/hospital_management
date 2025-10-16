import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "../models/userSchema.js";

dotenv.config({ path: "./config.env" });

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "MERN_STACK_HOSPITAL_MANAGEMENT_SYSTEM" });
    console.log("Connected to DB for seeding");

    const existing = await User.findOne({ email: "dr.jane@example.com" });
    if (existing) {
      console.log("Sample doctor already exists");
      process.exit(0);
    }

    const doctor = await User.create({
      firstName: "Jane",
      lastName: "Doe",
      email: "dr.jane@example.com",
      phone: "01234567890",
      nic: "1234567890123",
      dob: new Date("1980-01-01"),
      gender: "Female",
      password: "password123",
      role: "Doctor",
      doctorDepartment: "Pediatrics",
      docAvatar: {
        public_id: "seed",
        url: "https://via.placeholder.com/150",
      },
    });

    console.log("Seeded doctor:", doctor.firstName, doctor.lastName);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
