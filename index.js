import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize, { connect } from "./utils/db.js";

import authRoutes from "./routes/AuthRoute.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use(cors());


// routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Hello World" });
})

app.listen(PORT, () => {
    console.log("Server running on http://localhost:" + PORT);
    connect()
        .then(() => sequelize.sync())
        .then(() => console.log("Database Connected!"))
        .catch((err) => console.error("Database sync failed:", err));
})