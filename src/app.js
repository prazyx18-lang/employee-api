const express = require("express");
const app = express();

const employeeRoutes = require("./routes/employeeRoutes");

app.use(express.json());

app.use(express.static("public"));

app.use("/employees", employeeRoutes);

module.exports = app;