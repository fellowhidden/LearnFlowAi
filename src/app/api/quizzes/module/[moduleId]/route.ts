import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateAndParseJSON } from "@/lib/ai";
import { quizPrompt } from "@/lib/prompts";
import type { QuizData } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: { moduleId: string } }
) {
  try {
    // Check for existing quiz
    const existingQuiz = await prisma.quiz.findUnique({
      where: { moduleId: params.moduleId },
    });

    if (existingQuiz) {
      return NextResponse.json({
        quizId: existingQuiz.id,
        questions: existingQuiz.questions,
      });
    }

    // Generate quiz
    const module = await prisma.module.findUnique({
      where: { id: params.moduleId },
      include: {
        course: { include: { topic: true } },
      },
    });

    if (!module) {
      return NextResponse.json({ error: "Module not found" }, { status: 404 });
    }

    const topicName = module.course.topic?.name || module.course.customTopic || "General";
    const prompt = quizPrompt(
      topicName,
      module.course.level,
      module.title,
      module.keyConcepts
    );

    const quizData = await generateAndParseJSON<QuizData>(prompt);

    // Save to DB
    const quiz = await prisma.quiz.create({
      data: {
        moduleId: module.id,
        questions: quizData.questions as any,
      },
    });

    return NextResponse.json({
      quizId: quiz.id,
      questions: quiz.questions,
    });
  } catch (error) {
    console.error("Failed to get/generate quiz:", error);
    return NextResponse.json(
      { error: "Failed to load quiz" },
      { status: 500 }
    );
  }
}
