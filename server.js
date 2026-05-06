const express = require("express");
const session = require("express-session");

const authRoutes = require("./routes/authRoutes");

const app = express();


app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: false
  })
);

app.use("/", authRoutes);

app.listen(3000, () => {
  console.log("Server running");
});