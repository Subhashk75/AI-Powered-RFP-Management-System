import express from "express";
import { Vendor } from "../models/Vendor.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
try {
const vendors = await Vendor.find().sort({ name: 1 });
res.json(vendors);
} catch (err) {
next(err);
}
});

router.post("/", async (req, res, next) => {
try {
const vendor = await Vendor.create(req.body);
res.status(201).json(vendor);
} catch (err) {
next(err);
}
});

export default router;
