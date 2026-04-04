const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
require("dotenv").config();
const viewRoutes = require("./routes/viewRoutes");
const authRoutes = require("./routes/authRoutes");
const app = express();
const jwt = require("jsonwebtoken");

app.use(cookieParser());
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View Engine
app.set("view engine", "ejs");

// Routes 
app.use("/", viewRoutes);
app.use("/api/auth", authRoutes);

// connect database
connectDB();
app.listen(3000, ()=>{
    console.log('Server is running on port 3000')
})