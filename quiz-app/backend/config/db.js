const mongoose = require("mongoose");

let cachedPromise = null;

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGO_URI is not defined in environment variables.");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
      .then((m) => {
        console.log("MongoDB Connected");
        return m.connection;
      })
      .catch((err) => {
        cachedPromise = null;
        throw err;
      });
  }

  return cachedPromise;
};

module.exports = connectDB;
