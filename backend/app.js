const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors("*"));

app.use(express.json({ limit: "200kb" }));
app.use(express.urlencoded({ extended: true }));

const router = require("./routes/index.js");

app.use("/api", router);

module.exports = {app};

