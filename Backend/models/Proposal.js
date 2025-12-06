import mongoose from "mongoose";

const ProposalItemSchema = new mongoose.Schema({
itemName: String,
quantity: Number,
unitPrice: Number,
subtotal: Number,
notes: String
});

const ScoreSchema = new mongoose.Schema(
{
priceScore: Number,
termsScore: Number,
overallScore: Number,
explanation: String
},
{ _id: false }
);

const ProposalSchema = new mongoose.Schema(
{
rfpId: { type: mongoose.Schema.Types.ObjectId, ref: "Rfp", required: true },
vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },

rawEmail: {
  from: String,
  subject: String,
  body: String
},

totalPrice: Number,
currency: String,
deliveryTimeline: String,
paymentTerms: String,
warranty: String,

items: [ProposalItemSchema],
aiScores: ScoreSchema


},
{ timestamps: true }
);

export const Proposal = mongoose.model("Proposal", ProposalSchema);
