
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connection to MongoDB Atlas using the URI stored in .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    // Exit process with failure if the database fails to connect
    process.exit(1);
  }
};

module.exports = connectDB;