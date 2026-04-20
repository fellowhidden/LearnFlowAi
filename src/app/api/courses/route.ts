import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { generateAndParseJSON } from "@/lib/ai";
import { courseStructurePrompt } from "@/lib/prompts";
import type { CourseStructure } from "@/types";

export const dynamic = "force-dynamic";

// GET — list user's courses
export async function GET() {
  try {
    const { userId: clerkId } = auth();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { clerkId } });
    if (!user) {
      return NextResponse.json({ courses: [] });
    }

    const courses = await prisma.course.findMany({
      where: { userId: user.id },
      include: {
        topic: true,
        modules: { orderBy: { order: "asc" } },
      },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json({ courses });
  } catch (error) {
    console.error("Failed to fetch courses:", error);
    return NextResponse.json({ error: "Failed to fetch courses" }, { status: 500 });
  }
}

// POST — create a new course
export async function POST(request: NextRequest) {
  try {
    const { userId: clerkId } = auth();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Find or create user
    const user = await prisma.user.upsert({
      where: { clerkId },
      update: {},
      create: {
        clerkId,
        email: "",
        name: "Learner",
      },
    });

    const { topicSlug, customTopic, level, assessmentResult } = await request.json();

    // Find topic
    let topic = null;
    if (topicSlug && !customTopic) {
      topic = await prisma.topic.findUnique({ where: { slug: topicSlug } });
    }

    const topicName = customTopic || topic?.name || topicSlug?.replace(/-/g, " ") || "General";

    // Generate course structure via AI
    const prompt = courseStructurePrompt(
      topicName,
      level,
      assessmentResult?.gaps || []
    );

    const courseData = await generateAndParseJSON<CourseStructure>(prompt);

    // Create course and modules in database
    const course = await prisma.course.create({
      data: {
        userId: user.id,
        topicId: topic?.id || null,
        customTopic: customTopic || null,
        level,
        assessmentScore: assessmentResult || {},
        totalModules: courseData.modules.length,
        modules: {
          create: courseData.modules.map((mod, index) => ({
            order: mod.order || index + 1,
            title: mod.title,
            summary: mod.summary,
            keyConcepts: mod.keyConcepts || [],
            estimatedMinutes: mod.estimatedMinutes || 15,
            status: index === 0 ? "UNLOCKED" : "LOCKED",
          })),
        },
      },
    });

    return NextResponse.json({ courseId: course.id });
  } catch (error) {
    console.error("Failed to create course:", error);
    return NextResponse.json(
      { error: "Failed to create course" },
      { status: 500 }
    );
  }
}
