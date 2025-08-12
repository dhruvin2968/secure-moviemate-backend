import express from 'express';
import { connectDB } from './db/connectDB.js';
import dotenv from "dotenv";
import authRoutes from './routes/route.js';
import path from "path";
import cors from "cors";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
const PORT = 5050;
const __dirname=path.resolve();
app.use(cookieParser());
app.use(express.json());




const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";
console.log("🌍 NODE_ENV:", process.env.NODE_ENV);
console.log("🌐 CLIENT_URL:", clientUrl);

app.use(cors({
  origin: clientUrl,
   credentials: true
}));

// if (process.env.NODE_ENV === "production") {
// 	app.use(express.static(path.join(__dirname, "/frontend/dist")));

// 	app.get("*", (req, res) => {
// 		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
// 	});
// }


// ✅ Import confirmation
console.log("✅ Imported authRoutes");

// Mount your routes
app.use("/api/auth", authRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("API is running");
});

// Example Express route
app.get("/check-auth", (req, res) => {
  if (req.user) { // assuming you set req.user from session middleware
    res.json({ isAuthenticated: true, user: req.user });
  } else {
    res.json({ isAuthenticated: false });
  }
});


// Start server
app.listen(PORT, () => {
  connectDB();
  console.log("✅ Server is running on port", PORT);
});
