import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { XP_VALUES, QUIZ_PASS_THRESHOLD } from "@/lib/constants";
import type { QuizQuestion } from "@/types";

export const dynamic = "force-dynamic";

export async function POST(
  request: NextRequest,
  { params }: { params: { quizId: string } }
) {
  try {
    const { userId: clerkId } = auth();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { clerkId } });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const { answers } = await request.json();

    const quiz = await prisma.quiz.findUnique({
      where: { id: params.quizId },
    });

    if (!quiz) {
      return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
    }

    const questions = quiz.questions as unknown as QuizQuestion[];

    // Score
    let correct = 0;
    for (let i = 0; i < questions.length; i++) {
      if (answers[i] === questions[i].correctIndex) {
        correct++;
      }
    }

    const score = Math.round((correct / questions.length) * 100);
    const passed = score >= QUIZ_PASS_THRESHOLD;
    const isPerfect = score === 100;

    let xpEarned = 0;
    if (passed) {
      xpEarned = isPerfect ? XP_VALUES.QUIZ_PERFECT : XP_VALUES.QUIZ_PASS;
    }

    // Save attempt
    const attempt = await prisma.quizAttempt.create({
      data: {
        quizId: quiz.id,
        userId: user.id,
        answers,
        score,
        passed,
        xpEarned,
      },
    });

    // Award XP
    if (xpEarned > 0) {
      await prisma.user.update({
        where: { id: user.id },
        data: { xp: { increment: xpEarned } },
      });

      await prisma.course.updateMany({
        where: {
          modules: { some: { quiz: { id: quiz.id } } },
          userId: user.id,
        },
        data: { xpEarned: { increment: xpEarned } },
      });
    }

    // Check perfect quiz badge
    if (isPerfect) {
      const badge = await prisma.badge.findFirst({ where: { condition: "perfect_quiz" } });
      if (badge) {
        const existing = await prisma.userBadge.findFirst({
          where: { userId: user.id, badgeId: badge.id },
        });
        if (!existing) {
          await prisma.userBadge.create({
            data: { userId: user.id, badgeId: badge.id },
          });
          if (badge.xpReward > 0) {
            await prisma.user.update({
              where: { id: user.id },
              data: { xp: { increment: badge.xpReward } },
            });
          }
        }
      }
    }

    return NextResponse.json({
      score,
      correct,
      total: questions.length,
      passed,
      xpEarned,
    });
  } catch (error) {
    console.error("Failed to submit quiz attempt:", error);
    return NextResponse.json(
      { error: "Failed to submit quiz" },
      { status: 500 }
    );
  }
}
