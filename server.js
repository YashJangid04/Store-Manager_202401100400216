import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routes/product.routes.js";
dotenv.config();

const app = express();

app.use(express.json());

app.use("/products", router);
app.get("/", (req, res) => { res.send("Hello World") })

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
    await connectDB();
    console.log(`Server running on port ${PORT}`);
});