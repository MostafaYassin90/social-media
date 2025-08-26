import mongoose from "mongoose";
import "dotenv/config";

const  connectDB = async () => {
  try {
     await mongoose.connect(`${process.env.MONGODB_URL}/social-media`)
      console.log("DB Connection Successfully.")
    } catch (error) {
      console.log("Failed To Connect DB." + error + error.message)
  }
}
export default connectDB;