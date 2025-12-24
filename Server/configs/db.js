import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Listen for successful connection
    mongoose.connection.on("connected", () => {
      console.log("Database connected successfully");
    });

    // Connect to MongoDB
    await mongoose.connect(`${process.env.MONGODB_URI}/car-rental`);

  } catch (error) {
    console.log("Database connection error:", error.message);
  }
};

export default connectDB;
