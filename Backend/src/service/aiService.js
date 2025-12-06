import { model, generationConfig } from "./geminiClient.js";

/* -----------------------------------------------------
SAFE JSON PARSE
----------------------------------------------------- */
function safeJsonParse(str) {
try {
return JSON.parse(str);
} catch (err) {
console.error("❌ Gemini returned invalid JSON:", str);
throw new Error("INVALID_JSON_FROM_GEMINI");
}
}

/* -----------------------------------------------------

1. Generate RFP from natural text
   ----------------------------------------------------- */
   export async function generateRfpFromText(naturalText) {
   if (!naturalText || naturalText.trim().length < 10) {
   throw new Error("INVALID_INPUT");
   }

const prompt = `
You are an AI procurement assistant.
Convert user procurement requirements into structured RFP JSON:

Return EXACT JSON:
{
"title": string,
"description": string,
"budget": number | null,
"currency": "USD",
"deliveryTimeline": string | null,
"paymentTerms": string | null,
"warranty": string | null,
"items": [
{ "name": string, "quantity": number | null, "specs": string | null }
]
}

No explanations. JSON only.
Input:
${naturalText}
`;

const result = await model.generateContent({
contents: [{ role: "user", parts: [{ text: prompt }] }],
generationConfig
});

const text = result.response.text();
return safeJsonParse(text);
}

/* -----------------------------------------------------
2. Parse vendor proposal email → structured JSON
----------------------------------------------------- */
export async function parseProposalEmail(rfp, emailBody) {
if (!emailBody || emailBody.trim().length < 10) {
throw new Error("INVALID_INPUT");
}

const prompt = `
Extract structured vendor proposal information.

RFP:
${JSON.stringify(rfp, null, 2)}

Vendor email:
${emailBody}

Return EXACT JSON:
{
"totalPrice": number | null,
"currency": string | null,
"deliveryTimeline": string | null,
"paymentTerms": string | null,
"warranty": string | null,
"items": [
{
"itemName": string,
"quantity": number | null,
"unitPrice": number | null,
"subtotal": number | null,
"notes": string | null
}
]
}

If a field is missing, return null.
NO explanations.
`;

const result = await model.generateContent({
contents: [{ role: "user", parts: [{ text: prompt }] }],
generationConfig
});

const text = result.response.text();
return safeJsonParse(text);
}

/* -----------------------------------------------------
3. Score & compare vendor proposals
----------------------------------------------------- */
export async function scoreProposals(rfp, proposals) {
const prompt = `
Evaluate proposals for procurement.

RFP:
${JSON.stringify(rfp, null, 2)}

Proposals:
${JSON.stringify(proposals, null, 2)}

Return EXACT JSON array:
[
{
"_id": string,
"priceScore": number,
"termsScore": number,
"overallScore": number,
"explanation": string
}
]

No explanations outside JSON.
`;

const result = await model.generateContent({
contents: [{ role: "user", parts: [{ text: prompt }] }],
generationConfig
});

return safeJsonParse(result.response.text());
}
