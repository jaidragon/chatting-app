const express = require ("express");
const mongoose = require ("mongoose");
require ('dotenv').config();
const cors = require("cors");
const app = express();
app.use(cors());

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("connected to database"));

module.exports = app;