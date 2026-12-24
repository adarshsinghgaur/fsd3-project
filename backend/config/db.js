import mongoose from "mongoose";

const connectDB = async (uri = process.env.MONGO_URI) => {
  if (!uri) {
    throw new Error("MONGO_URI is missing. Set it in backend/.env.");
  }

  await mongoose.connect(uri, {
    dbName: "studentDB",
  });
  console.log("MongoDB connected successfully");
};

export default connectDB;
