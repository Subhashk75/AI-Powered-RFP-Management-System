import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI,
  openAiApiKey: process.env.OPENAI_API_KEY,
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.SMTP_FROM || "procurement@example.com"
  },
  publicBaseUrl: process.env.PUBLIC_BASE_URL || "http://localhost:4000"
};
