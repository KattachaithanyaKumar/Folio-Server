import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {connect} from "./utils/db.js";

const PORT = process.env.PORT || 3000;

const app = express();
dotenv.config();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    console.log("Hello World")
})

app.listen(PORT, () => {
    console.log("Server running on http://localhost:" + PORT);
    connect().then(() => console.log("Database Connected!"));
})