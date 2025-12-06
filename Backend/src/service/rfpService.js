import { Rfp } from "../../models/Rfp.js";
import { Vendor } from "../../models/Vendor.js";
import { sendRfpEmail } from "./emailService.js";

export async function createRfpFromAi() {
// Already handled inside route using generateRfpFromText()
return null;
}

export async function attachVendorsAndSend(rfpId, vendorIds) {
const rfp = await Rfp.findById(rfpId);
if (!rfp) throw new Error("RFP_NOT_FOUND");

const vendors = await Vendor.find({ _id: { $in: vendorIds } });

const results = await sendRfpEmail({ rfp, vendors });

rfp.vendorIds = vendorIds;
rfp.status = "sent";
await rfp.save();

return { rfp, sent: results };
}
