import express from "express";
import { Proposal } from "../models/Proposal.js";

const router = express.Router();

// Get all proposals OR proposals for specific RFP
router.get("/", async (req, res, next) => {
try {
const { rfpId } = req.query;
const filter = {};

if (rfpId) filter.rfpId = rfpId;

const proposals = await Proposal.find(filter)
  .populate("vendorId")
  .sort({ createdAt: -1 });

res.json(proposals);


} catch (err) {
next(err);
}
});

export default router;
