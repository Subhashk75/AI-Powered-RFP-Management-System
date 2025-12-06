# AI-Powered RFP Management System

A full-stack MERN application that automates end-to-end procurement workflows using **Gemini AI**, including RFP creation, vendor management, outbound email sending, inbound email parsing, proposal extraction, and AI-driven proposal comparison.

---

## 🚀 Overview

Traditional procurement via RFPs is slow, highly manual, and inconsistent. This project solves that using:

* **Natural Language → Structured RFP (AI-Generated)**
* **Automated Vendor Email Sending**
* **Inbound Email Parsing** (extract vendor proposal details)
* **AI-Driven Proposal Comparison & Scoring**
* **Dashboard for RFPs, Vendors, and Proposals**

This system demonstrates how AI can streamline procurement operations from start to finish.

---

## 🧠 Key Features

### ✅ 1. AI-Generated RFPs

Users describe procurement needs in plain English.
Gemini AI converts the text into structured JSON:

* Title
* Description
* Budget
* Delivery timeline
* Payment terms
* Warranty
* Items list

---

### ✅ 2. Vendor Management

* Add vendors
* Store email, phone, notes & tags
* Select vendors to send RFPs

---

### ✅ 3. Send RFPs via Email

The app sends formatted RFP emails to selected vendors using SMTP (Nodemailer).

---

### ✅ 4. Receive Vendor Responses (Inbound Email API)

Vendors reply by email.
Your inbound webhook accepts:

* Sender
* Subject
* Email body
* RFP ID

The system:

1. Identifies vendor
2. Uses **Gemini AI** to extract proposal details
3. Stores proposals in MongoDB

---

### ✅ 5. AI Proposal Comparison

For each RFP, multiple vendor proposals are compared using Gemini AI:

* Price score
* Terms score
* Overall score
* Explanation

Scores are saved in DB and shown in the dashboard.

---

# 🏗️ Tech Stack

### **Frontend**

* React + Vite
* Axios
* Tailwind / Chakra UI (optional)

### **Backend**

* Node.js
* Express.js
* Nodemailer
* Gemini AI SDK (`@google/generative-ai`)

### **Database**

* MongoDB + Mongoose ORM

### **AI**

* Google Gemini (2.0 Flash Experimental)
* AI used for RFP generation, proposal extraction, proposal scoring

---

# 📁 Project Structure

```
backend/
│── src/
│   ├──--
│   │   └── app.js
│   ├── services/
│   │   └── geminiClient.js
│   ├── services/
│   │   ├── aiService.js
│   │   ├── emailService.js
│   │   ├── proposalService.js
│   │   └── rfpService.js
│   ├── routes/
│   │   ├── rfpRoutes.js
│   │   ├── vendorRoutes.js
│   │   ├── proposalRoutes.js
│   │   └── inboundEmailRoutes.js
│   ├── models/
│   │   ├── Rfp.js
│   │   ├── Proposal.js
│   │   └── Vendor.js
│── config/
│   └── env.js
│── server.js
frontend/
│── src/
│   ├── api/
│   │   └── client.js
│   ├── components/
│   ├── pages/
│   └── App.jsx
```

---

# ⚙️ Environment Variables

Create a `.env` file in backend:

```
PORT=5000

# MongoDB
MONGO_URI=mongodb://localhost:27017/rfp_db

# Gemini AI
GEMINI_API_KEY=your_gemini_key

# SMTP
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_password
SMTP_FROM="Procurement Team <your_email>"
```

---

# 🧩 API Endpoints

## **RFP Endpoints**

| Method | Endpoint                | Description                |
| ------ | ----------------------- | -------------------------- |
| POST   | `/api/rfps/from-text`   | Create an AI-generated RFP |
| GET    | `/api/rfps`             | List all RFPs              |
| GET    | `/api/rfps/:id`         | Get single RFP             |
| POST   | `/api/rfps/:id/send`    | Send RFP emails            |
| GET    | `/api/rfps/:id/compare` | AI-based proposal scoring  |

---

## **Vendor Endpoints**

| Method | Endpoint       | Description  |
| ------ | -------------- | ------------ |
| GET    | `/api/vendors` | List vendors |
| POST   | `/api/vendors` | Add vendor   |

---

## **Proposal Endpoints**

| Method | Endpoint                   | Description              |
| ------ | -------------------------- | ------------------------ |
| GET    | `/api/proposals?rfpId=xxx` | Get proposals for an RFP |

---

## **Email Inbound Endpoint**

Vendor replies from email provider should call:

| Method | Endpoint             | Description                        |
| ------ | -------------------- | ---------------------------------- |
| POST   | `/api/email/inbound` | Parse vendor email + save proposal |

Payload expected:

```json
{
  "from": "Vendor A <vendor@example.com>",
  "subject": "Re: RFP: Laptops",
  "text": "Free-form email body...",
  "rfpId": "65abced12345..."
}
```

---

# ▶️ Running the Project

### **Backend**

```bash
cd backend
npm install
npm run dev
```

### **Frontend**

```bash
cd frontend
npm install
npm run dev
```

---

# 🧪 Testing AI Functions (Optional)

### Test AI RFP generation:

```bash
POST http://localhost:5000/api/rfps/from-text
{
  "text": "I need 20 laptops, 15 monitors, delivery in 30 days, budget 50k"
}
```

### Test inbound email:

```bash
POST http://localhost:5000/api/email/inbound
{
  "from": "Dell <sales@dell.com>",
  "subject": "Re: RFP",
  "text": "We offer laptops for 900 each...",
  "rfpId": "..."
}
```

---

# 📹 Demo Video Requirements (as per assignment)

Your demo should show:

1. Creating RFP from natural language
2. Managing vendors & sending RFP email
3. Receiving vendor email (via API)
4. AI-parsed proposal extraction
5. AI-based comparison + recommendation
6. Short code walkthrough (AI integration + email flow)

---

# 💡 What I Learned

* How AI can transform free-form text into structured procurement data
* How to design clean routing + service layers in an Express backend
* How to integrate email sending + inbound webhooks
* How to apply LLMs to structured proposal scoring
* How to build a full workflow MERN application end-to-end

---

# 📌 Future Improvements

* Multi-RFP user authentication
* Document upload parsing (PDF proposals)
* Real IMAP inbox listener
* UI dashboards & rich proposal comparison
* Vendor portal login

---

# 🏁 Conclusion

This project delivers a complete, AI-powered RFP automation system built on modern tools. It demonstrates:

* Full-stack development
* AI prompt engineering
* Data extraction & structuring
* Email automation
* Real-world procurement logic

It is ready for deployment and suitable for portfolio, internships, or interview demonstrations.
