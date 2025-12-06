// backend/src/services/emailService.js
import nodemailer from "nodemailer";
import { config } from "../config/env.js";

/**
 * Transporter (Gmail or custom SMTP)
 * 
 * If using Gmail:
 * - enable 2FA
 * - generate app password
 */
const transporter = nodemailer.createTransport({
  host: config.smtp.host,         // e.g. smtp.gmail.com
  port: config.smtp.port,         // e.g. 587
  secure: config.smtp.secure,     // false for TLS
  auth: {
    user: config.smtp.user,
    pass: config.smtp.pass,       // app password
  },
});

/**
 * Sends RFP invitation email to vendors
 */
export async function sendRfpEmail({ rfp, vendors }) {
  const subject = `RFP Invitation: ${rfp.title}`;

  const bodyHtml = `
    <div style="font-family: Arial; line-height: 1.5;">
      <h2>Request for Proposal (RFP)</h2>
      <p>You are invited to submit a proposal for the following requirement:</p>

      <h3>${rfp.title}</h3>
      <p><strong>Budget:</strong> ${rfp.budget ?? "N/A"} ${rfp.currency}</p>
      <p><strong>Delivery Timeline:</strong> ${rfp.deliveryTimeline || "N/A"}</p>
      <p><strong>Payment Terms:</strong> ${rfp.paymentTerms || "N/A"}</p>
      <p><strong>Warranty:</strong> ${rfp.warranty || "N/A"}</p>

      <h4>Items Required:</h4>
      <ul>
        ${rfp.items
          .map(
            (item) => `
          <li>
            <strong>${item.name}</strong> - Qty: ${item.quantity ?? "N/A"}<br/>
            Specs: ${item.specs || "N/A"}
          </li>
        `
          )
          .join("")}
      </ul>

      <p>Please reply to this email with your complete proposal including pricing, timelines, and terms.</p>
      <br/>
      <p>Regards,<br/>Procurement Team</p>
    </div>
  `;

  const sendResults = [];

  for (const vendor of vendors) {
    try {
      const info = await transporter.sendMail({
        from: config.smtp.from, // "Procurement Team <your-email>"
        to: vendor.email,
        subject,
        html: bodyHtml,
      });

      sendResults.push({
        vendorId: vendor._id,
        emailId: info.messageId,
        status: "sent",
      });
    } catch (error) {
      console.error("Error sending email to vendor:", vendor.email, error);
      sendResults.push({
        vendorId: vendor._id,
        status: "error",
        error: error.message,
      });
    }
  }

  return sendResults;
}
