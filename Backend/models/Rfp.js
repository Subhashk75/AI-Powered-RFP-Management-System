import mongoose from "mongoose";

const RfpItemSchema = new mongoose.Schema({
name: String,
quantity: Number,
specs: String
});

const RfpSchema = new mongoose.Schema(
{
title: { type: String, required: true },
description: String,
budget: Number,
currency: { type: String, default: "USD" },
deliveryTimeline: String,
paymentTerms: String,
warranty: String,

status: {
  type: String,
  enum: ["draft", "sent", "closed"],
  default: "draft"
},

items: [RfpItemSchema],

vendorIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Vendor" }]

},
{ timestamps: true }
);

export const Rfp = mongoose.model("Rfp", RfpSchema);
