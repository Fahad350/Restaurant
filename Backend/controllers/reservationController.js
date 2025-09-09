import ErrorHandler from "../errors/error.js";
import { Reservation } from "../models/reservationSchema.js";

export const handleReservation = async (req, res, next) => {
  const { firstName, lastName, email, phone, time, date } = req.body;

  if (!firstName || !lastName || !email || !phone || !time || !date) {
    return next(new ErrorHandler("Please Fill All Required Fields!", 400));
  }
  try {
    await Reservation.create({ firstName, lastName, email, phone, time, date });
    res.status(200).json({
      success: true,
      message: "Reservation Process Completed",
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const ValidationErrors = Object.values(error.errors).map(
        (err) => err.message
      );
      return next(new ErrorHandler(ValidationErrors.join(" , "), 400));
    }
  }
};
