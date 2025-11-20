import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { prisma } from "@/lib/prisma";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("❌ GEMINI_API_KEY not found in environment variables");
}

const ai = new GoogleGenerativeAI(apiKey!);

export async function POST(req: Request) {
  try {
    const { content, title } = await req.json();

    if (!content) {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 }
      );
    }

    const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      Summarize this article in 3–4 clear and concise sentences:
      ---
      ${content}
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const newArticle = await prisma.articles.create({
      data: {
        title,
        content,
        summary: text,
      },
    });

    return NextResponse.json({ summary: text, data: newArticle });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    return NextResponse.json(
      { error: "Failed to summarize article", details: error.message },
      { status: 500 }
    );
  }
}

export const GET = async () => {
  const response = await prisma.articles.findMany();
  console.log(response);
  return NextResponse.json({ data: response });
};
