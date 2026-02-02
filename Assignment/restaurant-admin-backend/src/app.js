const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const menuRoutes = require("./routes/menu.routes");
const orderRoutes = require("./routes/order.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

app.use(errorHandler);

module.exports = app;
