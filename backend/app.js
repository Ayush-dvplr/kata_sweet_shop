const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors("*"));

app.use(express.json({ limit: "200kb" }));
app.use(express.urlencoded({ extended: true }));

const configureRoutes = require("./routes/routesConfig.js");

module.exports = {app};

