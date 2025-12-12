// impoprt the pakages
const express = require("express");
const routes = require("./routes.js");

//create an express app
const app = express();
const PORT = 3000;

app.use(express.json());

// use the routes
app.use("/api/v1", routes);

// listen on a port
app.listen(PORT, () => {
  console.log("Server in running...");
});
