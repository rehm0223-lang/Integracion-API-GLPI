const express = require("express");
const bodyParser = require("body-parser");
const ticketRoutes = require("./routes/ticketRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(bodyParser.json());

app.use("/glpi", ticketRoutes);
app.use("/glpi", userRoutes);

app.listen(3000, () => {
  console.log("Backend corriendo en http://localhost:3000");
});
