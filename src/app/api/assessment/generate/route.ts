import { NextRequest, NextResponse } from "next/server";
import { generateAndParseJSON } from "@/lib/ai";
import { assessmentPrompt } from "@/lib/prompts";

export async function POST(request: NextRequest) {
  try {
    const { topicSlug, customTopic } = await request.json();

    const topicName = customTopic || topicSlug?.replace(/-/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase()) || "General Knowledge";

    const prompt = assessmentPrompt(topicName);
    const data = await generateAndParseJSON<{ questions: Array<{
      id: number;
      question: string;
      type: string;
      options: string[];
      correctIndex: number;
      difficulty: string;
    }> }>(prompt);

    return NextResponse.json({ questions: data.questions });
  } catch (error) {
    console.error("Assessment generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate assessment" },
      { status: 500 }
    );
  }
}
