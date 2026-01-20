require("dotenv").config();
const express = require("express");
const sequelize = require("./config/db");
const app = express();

const studentRoutes = require("./routes/studentRoutes");

app.use(express.json());

app.use("/api/students", studentRoutes);

sequelize.sync().then(() => {
  console.log("database synced");
  app.listen(3000, () => {
    console.log("server run on port no 3000");
  });
});
