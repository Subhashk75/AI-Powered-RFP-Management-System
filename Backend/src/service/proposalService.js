import { Proposal } from "../../models/Proposal.js";

export async function createProposalFromParsedEmail({
rfpId,
vendorId,
rawEmail,
parsed
}) {
return await Proposal.create({
rfpId,
vendorId,
rawEmail,
totalPrice: parsed.totalPrice,
currency: parsed.currency || "USD",
deliveryTimeline: parsed.deliveryTimeline,
paymentTerms: parsed.paymentTerms,
warranty: parsed.warranty,
items: parsed.items || [],
});
}
