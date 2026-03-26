const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
const port = 3000;
const connectionString = process.env.CONNECTION_STRING;
const bookRouter = require("./routes/books.routes");

app.use(express.json());
app.use("/books", bookRouter);

app.get("/", (req, res) => {
  res.send("Hello World2");
});

app.listen(port, () => {
  console.log("Server is running on port 3000");
});

mongoose
  .connect(connectionString)
  .then(() => console.log("Connected to MongoDB"));
