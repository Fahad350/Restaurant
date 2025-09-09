import mongoose from "mongoose";

const dbConnection = () => {
  mongoose
    .connect(process.env.MONGO_URI, {
      dbName: "restaurant",
    })
    .then(() => {
      console.log("connected to database!");
    })
    .catch((err) => {
      console.log("database connection error");
    });
};

export default dbConnection;
