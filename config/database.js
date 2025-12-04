import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const ConnectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ DB Connected Successfully..");
  } catch (err) {
    console.log("❌ MongoDB Connection Error:", err.message);
  }
};






// // const mongoose = require ("mongoose")
// import mongoose from "mongoose";
// import dotenv from 'dotenv'
// dotenv.config()

// export const ConnectDB =() =>{

// mongoose.connect(process.env.MONGO_URL)
// .then(()=> console.log("DB Connected Success.."))
// .catch(err => console.log(err));

// }


