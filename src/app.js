const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
app.use(express.json());
app.use(cookieParser());

const userRoutes = require("./routes/user.routes");
app.use("/auth", userRoutes);

module.exports = app;
