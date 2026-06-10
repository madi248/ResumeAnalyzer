import { GoogleGenAI, Type } from "@google/genai";
import { Request, Response } from 'express';

export default async function handler(req: Request, res: Response) {
    // Only accept POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        if (!process.env.GEMINI_API_KEY) {
            console.error("GEMINI_API_KEY is not defined in the Vercel environment.");
            return res.status(500).json({ error: 'Server configuration error: Gemini API key is missing. Please add GEMINI_API_KEY in the Vercel Environment Variables settings.' });
        }

        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const { resumeText, jobDescription } = req.body;

        if (!resumeText) {
            return res.status(400).json({ error: 'Missing resumeText in request body' });
        }

        const model = "gemini-2.5-flash"; // Using flash for speed and cost efficiency

        const prompt = `
      You are an expert ATS (Applicant Tracking System) and Resume Coach.
      Analyze the following resume text and provide a detailed report.
      
      ${jobDescription ? `Compare it against this Job Description: ${jobDescription}` : 'Analyze it for general employability in the tech industry (or inferred industry from content).'}

      Resume Text:
      ${resumeText}

      Provide the output in strict JSON format matching the schema below.
      - atsScore: A number between 0-100 based on formatting, keywords, and clarity.
      - summary: A brief professional summary of the candidate's profile (max 2 sentences).
      - skillGaps: List of critical skills missing for the role/industry.
      - improvements: Specific actionable suggestions.
      - keywordsFound: Strong keywords present in the resume.
      - keywordsMissing: Important keywords that should be added.
    `;

        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        atsScore: { type: Type.NUMBER },
                        summary: { type: Type.STRING },
                        skillGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
                        improvements: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    section: { type: Type.STRING },
                                    suggestion: { type: Type.STRING },
                                    priority: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
                                },
                            },
                        },
                        keywordsFound: { type: Type.ARRAY, items: { type: Type.STRING } },
                        keywordsMissing: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                },
            },
        });

        const text = response.text;
        if (!text) {
            throw new Error("No response from AI");
        }

        const result = JSON.parse(text);
        return res.status(200).json(result);
    } catch (error) {
        console.error('Error analyzing resume:', error);
        return res.status(500).json({ error: 'Internal Server Error', details: error instanceof Error ? error.message : String(error) });
    }
}
