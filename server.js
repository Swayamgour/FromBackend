import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import studentRoute from "./routes/studentRoute.js";


dotenv.config();
const app = express();

connectDB();
app.use(cors());
app.use(express.json());

// app.use("/api/auth", authRoutes);
// app.use("/api/project", projectRoutes);


// app.use("/api/StudentFrom" ,  )

app.use("/api/student", studentRoute);

// Fixed the root route - you can't use JSX in Express
app.get("/", (req, res) => {
    res.send("<h1>Hello World!</h1>");
});

// Alternatively, you can send JSON
app.get("/api", (req, res) => {
    res.json({
        message: "Welcome to Construction Management API",
        version: "1.0.0"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));