import express from "express";
import { Rfp } from "../models/Rfp.js";
import { Vendor } from "../models/Vendor.js";
import { parseProposalEmail } from "../src/service/aiService.js";
import { createProposalFromParsedEmail } from "../src/service/proposalService.js";

const router = express.Router();

/**
 * Example inbound payload shape (you adapt to your provider):
 * {
 *   "from": "Vendor A <vendor@example.com>",
 *   "subject": "Re: RFP: Laptops and Monitors",
 *   "text": "free form email body...",
 *   "rfpId": "...",   // can also be inferred from subject/thread
 * }
 */
router.post("/inbound", async (req, res, next) => {
try {
const { from, subject, text, rfpId } = req.body;

if (!rfpId || !text || !from) {
  return res.status(400).json({ message: "missing fields" });
}

const rfp = await Rfp.findById(rfpId);
if (!rfp) return res.status(404).json({ message: "RFP not found" });

const match = from.match(/<(.+?)>/);
const email = match ? match[1] : from;

let vendor = await Vendor.findOne({ email });
if (!vendor) {
  vendor = await Vendor.create({
    name: from.replace(/<.*>/, "").trim(),
    email
  });
}

const parsed = await parseProposalEmail(rfp.toObject(), text);

const proposal = await createProposalFromParsedEmail({
  rfpId,
  vendorId: vendor._id,
  rawEmail: { from, subject, body: text },
  parsed
});

res.status(201).json(proposal);

} catch (err) {
next(err);
}
});

export default router;
