const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const routes = require("./api/routes/routes.js");
const checkApiKey = require("./api/middleware/check-apikey");
const connect = require("./config/db/db.config");

dotenv.config();

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(
  cors({
    origin: "https://www.anasmasti.com",
    credentials: true,
    methods: ["GET", "POST"],
    allowedHeaders:
      "Content-Type, X-Requested-With, Accept, Origin, Authorization, Api-Key-Access",
  })
);

const withDatabase = (req, res, next) =>
  connect().then(
    () => next(),
    () => res.status(503).json({ message: "Contact delivery is unavailable." })
  );

app.use("/api/v1/contact", checkApiKey, withDatabase);
app.use("/api/v1", checkApiKey, routes);

module.exports = app;
