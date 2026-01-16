import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import adminRoutes from "./routes/adminRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGOURI = process.env.MONGOURI;

app.use(cors());
app.use(express.json());

app.use("/api/admin", adminRoutes);
app.use("/api/student", studentRoutes);

mongoose.connect(MONGOURI).then(() => {
        console.log("db connected");
        app.listen(PORT, () => {
            console.log(`server is running on port : ${PORT}`)
        })
    }
).catch((error) => {
    console.log("db connected failed", error);
})