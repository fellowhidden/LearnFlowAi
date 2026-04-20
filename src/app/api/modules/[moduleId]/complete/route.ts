import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { XP_VALUES } from "@/lib/constants";

export const dynamic = "force-dynamic";

export async function POST(
  request: NextRequest,
  { params }: { params: { moduleId: string } }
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

    const module = await prisma.module.findUnique({
      where: { id: params.moduleId },
      include: {
        course: {
          include: { modules: { orderBy: { order: "asc" } } },
        },
      },
    });

    if (!module) {
      return NextResponse.json({ error: "Module not found" }, { status: 404 });
    }

    // Mark module complete
    await prisma.module.update({
      where: { id: module.id },
      data: {
        status: "COMPLETED",
        completedAt: new Date(),
      },
    });

    // Unlock next module
    const nextModule = module.course.modules.find(
      (m) => m.order === module.order + 1
    );

    if (nextModule) {
      await prisma.module.update({
        where: { id: nextModule.id },
        data: { status: "UNLOCKED" },
      });
    }

    // Update course progress
    const completedCount = module.course.modules.filter(
      (m) => m.status === "COMPLETED" || m.id === module.id
    ).length;

    const isCourseDone = completedCount === module.course.totalModules;

    await prisma.course.update({
      where: { id: module.courseId },
      data: {
        completedModules: completedCount,
        xpEarned: { increment: XP_VALUES.MODULE_COMPLETE },
        status: isCourseDone ? "COMPLETED" : "IN_PROGRESS",
      },
    });

    // Award XP to user
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate) : null;
    lastActive?.setHours(0, 0, 0, 0);

    const isNewDay = !lastActive || lastActive.getTime() !== today.getTime();
    const isConsecutive = lastActive && (today.getTime() - lastActive.getTime() <= 86400000);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        xp: { increment: XP_VALUES.MODULE_COMPLETE },
        streak: isConsecutive ? { increment: 1 } : isNewDay ? 1 : user.streak,
        lastActiveDate: new Date(),
      },
    });

    // Check badges
    await checkAndAwardBadges(user.id, completedCount, module.course.modules.length);

    return NextResponse.json({
      success: true,
      xpEarned: XP_VALUES.MODULE_COMPLETE,
      nextModuleId: nextModule?.id || null,
      courseDone: isCourseDone,
    });
  } catch (error) {
    console.error("Failed to complete module:", error);
    return NextResponse.json(
      { error: "Failed to complete module" },
      { status: 500 }
    );
  }
}

async function checkAndAwardBadges(userId: string, completedModules: number, totalModules: number) {
  try {
    // First module badge
    if (completedModules === 1) {
      await awardBadge(userId, "complete_first_module");
    }

    // Course complete badge
    if (completedModules === totalModules) {
      await awardBadge(userId, "complete_course");
    }

    // Check streak badges
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user && user.streak >= 7) {
      await awardBadge(userId, "streak_7");
    }
    if (user && user.streak >= 30) {
      await awardBadge(userId, "streak_30");
    }

    // Check courses count
    const coursesCount = await prisma.course.count({ where: { userId } });
    if (coursesCount >= 3) {
      await awardBadge(userId, "start_3_courses");
    }
  } catch (error) {
    console.error("Badge check error:", error);
  }
}

async function awardBadge(userId: string, condition: string) {
  try {
    const badge = await prisma.badge.findFirst({ where: { condition } });
    if (!badge) return;

    const existing = await prisma.userBadge.findFirst({
      where: { userId, badgeId: badge.id },
    });

    if (!existing) {
      await prisma.userBadge.create({
        data: { userId, badgeId: badge.id },
      });

      // Award badge XP
      if (badge.xpReward > 0) {
        await prisma.user.update({
          where: { id: userId },
          data: { xp: { increment: badge.xpReward } },
        });
      }
    }
  } catch (error) {
    console.error("Award badge error:", error);
  }
}
