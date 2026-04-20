import { NextRequest, NextResponse } from "next/server";
import { generateAndParseJSON } from "@/lib/ai";
import { evaluationPrompt } from "@/lib/prompts";
import type { AssessmentResult } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const { topicSlug, customTopic, questions, answers } = await request.json();

    const topicName = customTopic || topicSlug?.replace(/-/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase()) || "General Knowledge";

    // Build answers with correctness for the AI
    const answersWithCorrectness = questions.map((q: {
      question: string;
      options: string[];
      correctIndex: number;
      difficulty: string;
    }, i: number) => {
      const userAnswer = answers[i];
      const isCorrect = userAnswer === q.correctIndex;
      return `Q${i + 1} (${q.difficulty}): ${q.question}\nUser chose: ${q.options[userAnswer] || "No answer"} — ${isCorrect ? "CORRECT" : `INCORRECT (correct: ${q.options[q.correctIndex]})`}`;
    }).join("\n\n");

    const prompt = evaluationPrompt(topicName, answersWithCorrectness);
    const result = await generateAndParseJSON<AssessmentResult>(prompt);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Assessment evaluation error:", error);
    return NextResponse.json(
      { error: "Failed to evaluate assessment" },
      { status: 500 }
    );
  }
}
