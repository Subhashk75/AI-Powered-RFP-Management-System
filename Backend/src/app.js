import express from "express";
import cors from "cors";
import morgan from "morgan";
import rfpRoutes from "../routes/rfpRoutes.js";
import vendorRoutes from "../routes/vendorRoutes.js";
import proposalRoutes from "../routes/proposalRoutes.js";
import emailRoutes from "../routes/emailRoutes.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/rfps", rfpRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/proposals", proposalRoutes);
app.use("/api/email", emailRoutes);

// Basic error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Internal server error" });
});

export default app;
