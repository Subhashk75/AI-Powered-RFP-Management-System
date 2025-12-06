import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(apiKey);

export const model = genAI.getGenerativeModel({
model: "gemini-2.0-flash-exp",
});

export const generationConfig = {
temperature: 0.2,
topP: 0.9,
maxOutputTokens: 4096,
responseMimeType: "application/json",
};
