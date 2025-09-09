import mongoose from "mongoose";
import validator from "validator";

const reservationSchema = new mongoose.Schema({
  firstName: {
    type: "String",
    required: true,
    minLength: [3, "First Name must contain 3 letters"],
  },
  lastName: {
    type: "String",
    required: true,
    minLength: [3, "Last Name must contain 3 letters"],
  },
  email: {
    type: "String",
    required: true,
    validate: [validator.isEmail, "provide a valid email"],
  },
  phone: {
    type: "String",
    required: true,
    minLength: [11, "phoen number must contain 11 digits"],
    maxLength: [11, "phoen number must contain 11 digits"],
  },
  time: {
    type: "String",
    required: true,
  },
  date: {
    type: "String",
    required: true,
  },
});

export const Reservation = mongoose.model("Reservation", reservationSchema);
