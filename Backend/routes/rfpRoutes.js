import express from "express";
import { Rfp } from "../models/Rfp.js";
import { Proposal } from "../models/Proposal.js";
import {
generateRfpFromText,
scoreProposals
} from "../services/aiService.js";
import { attachVendorsAndSend } from "../services/rfpService.js";

const router = express.Router();

// Create RFP using AI (Gemini)
router.post("/from-text", async (req, res, next) => {
try {
const { text } = req.body;
if (!text) return res.status(400).json({ message: "text is required" });


const structured = await generateRfpFromText(text);

const rfp = await Rfp.create({
  ...structured,
  description: text,
  status: "draft"
});

res.status(201).json(rfp);


} catch (err) {
next(err);
}
});

// Get all RFPs
router.get("/", async (req, res, next) => {
try {
const rfps = await Rfp.find().sort({ createdAt: -1 });
res.json(rfps);
} catch (err) {
next(err);
}
});

// Get single RFP
router.get("/:id", async (req, res, next) => {
try {
const rfp = await Rfp.findById(req.params.id).populate("vendorIds");
if (!rfp) return res.status(404).json({ message: "RFP not found" });
res.json(rfp);
} catch (err) {
next(err);
}
});

// Attach vendors + send emails
router.post("/:id/send", async (req, res, next) => {
try {
const { vendorIds } = req.body;


if (!vendorIds || !Array.isArray(vendorIds)) {
  return res.status(400).json({ message: "vendorIds array required" });
}

const result = await attachVendorsAndSend(req.params.id, vendorIds);
res.json(result);


} catch (err) {
next(err);
}
});

// AI Comparison
router.get("/:id/compare", async (req, res, next) => {
try {
const rfp = await Rfp.findById(req.params.id);
if (!rfp) return res.status(404).json({ message: "RFP not found" });


const proposals = await Proposal.find({ rfpId: rfp._id }).populate(
  "vendorId"
);

const aiInput = proposals.map((p) => ({
  _id: p._id.toString(),
  vendorName: p.vendorId?.name,
  totalPrice: p.totalPrice,
  currency: p.currency,
  deliveryTimeline: p.deliveryTimeline,
  paymentTerms: p.paymentTerms,
  warranty: p.warranty,
  items: p.items
}));

const scores = await scoreProposals(rfp.toObject(), aiInput);

const updated = [];

for (const s of scores) {
  const p = await Proposal.findByIdAndUpdate(
    s._id,
    {
      aiScores: {
        priceScore: s.priceScore,
        termsScore: s.termsScore,
        overallScore: s.overallScore,
        explanation: s.explanation
      }
    },
    { new: true }
  ).populate("vendorId");

  updated.push(p);
}

res.json({ rfp, proposals: updated });

} catch (err) {
next(err);
}
});

export default router;
