import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path"; // 👈 ADD THIS
import { swaggerSetup } from "./docs/swagger";
import authRoutes from "./modules/auth/auth.routes";
import providerRoutes from "./modules/provider/provider.routes";

dotenv.config();

const app = express();
swaggerSetup(app);

/* =====================
   GLOBAL MIDDLEWARES
===================== */
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

/* =====================
   🔥 STATIC FILE SERVING (VERY IMPORTANT)
===================== */
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);

/* =====================
   HEALTH CHECK
===================== */
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "OG Backend is running",
  });
});

/* =====================
   AUTH ROUTES
===================== */
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/providers", providerRoutes);

/* =====================
   FALLBACK ROUTE
===================== */
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

export default app;
