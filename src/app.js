const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
app.use(express.json());
app.use(cookieParser());

const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");

app.use("/auth", userRoutes);
app.use("/post", postRoutes);

module.exports = app;
