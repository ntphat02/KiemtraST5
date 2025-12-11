const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// KẾT NỐI MONGODB
mongoose
  .connect("mongodb://localhost:27017/kiemtra")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/api/products", productRoutes);

app.listen(3000, () => console.log("Server chạy port 3000"));
