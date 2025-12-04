import express from "express";
import dotenv from "dotenv";
import ContactRouter from "./routes/contact-routes.js";
import Contact from "./models/contacts.models.js";
import { ConnectDB } from "./config/database.js";

// Load .env variables
dotenv.config();

const app = express();

// Port from .env OR default
export const PORT = process.env.PORT || 3000;

// Connect to MongoDB
ConnectDB();

// Set View Engine
app.set("view engine", "ejs");

// Middlewares
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

// Routes
app.use("/", ContactRouter);

// Start server
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});








// // const express = require("express");
// import express from "express";
// const app = express();


// import ContactRouter from "./routes/contact-routes.js"


// // const Contact = require ("./models/contacts.models")
// import Contact from "./models/contacts.models.js";

// export const PORT = process.env.PORT

// import {ConnectDB } from "./config/database.js"
// // Database Connection 
// ConnectDB();


// // app.get("/", (req, res) => {
// //   res.send("Server is running perfectly ✅");
// // });


// app.listen(PORT, () => {
//   console.log(`Server started at http://localhost:${PORT}`);
// });

// // -----------------------------------

// // --MiddleWare--
// app.set('view engine', 'ejs')
// app.use(express.urlencoded({extended:false}))
// app.use(express.static('public'))

// // --Routes--
// app.use("/", ContactRouter);



