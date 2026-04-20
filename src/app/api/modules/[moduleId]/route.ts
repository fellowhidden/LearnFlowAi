import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateAIResponse } from "@/lib/ai";
import { moduleContentPrompt } from "@/lib/prompts";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: { moduleId: string } }
) {
  try {
    const module = await prisma.module.findUnique({
      where: { id: params.moduleId },
      include: {
        course: {
          include: { topic: true },
        },
      },
    });

    if (!module) {
      return NextResponse.json({ error: "Module not found" }, { status: 404 });
    }

    // Lazy content generation
    if (!module.content) {
      const topicName = module.course.topic?.name || module.course.customTopic || "General";
      const level = module.course.level;

      try {
        const prompt = moduleContentPrompt(
          topicName,
          level,
          module.title,
          module.keyConcepts
        );

        const content = await generateAIResponse(prompt);

        // Save to DB
        const updated = await prisma.module.update({
          where: { id: module.id },
          data: { content },
        });

        return NextResponse.json({ module: { ...updated, course: undefined } });
      } catch (error) {
        console.error("Content generation failed:", error);
        return NextResponse.json({
          module: { ...module, course: undefined },
          generating: true,
        });
      }
    }

    return NextResponse.json({ module: { ...module, course: undefined } });
  } catch (error) {
    console.error("Failed to fetch module:", error);
    return NextResponse.json(
      { error: "Failed to fetch module" },
      { status: 500 }
    );
  }
}
