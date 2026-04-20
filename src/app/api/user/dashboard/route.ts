import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { userId: clerkId } = auth();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { clerkId },
    });

    if (!user) {
      return NextResponse.json({
        user: { name: "", xp: 0, streak: 0 },
        inProgressCourses: [],
        completedCourses: [],
        recentBadges: [],
        weeklyProgress: [],
      });
    }

    const inProgressCourses = await prisma.course.findMany({
      where: { userId: user.id, status: "IN_PROGRESS" },
      include: { topic: true, modules: { orderBy: { order: "asc" } } },
      orderBy: { updatedAt: "desc" },
    });

    const completedCourses = await prisma.course.findMany({
      where: { userId: user.id, status: "COMPLETED" },
      include: { topic: true, modules: { orderBy: { order: "asc" } } },
      orderBy: { updatedAt: "desc" },
      take: 5,
    });

    const recentBadges = await prisma.userBadge.findMany({
      where: { userId: user.id },
      include: { badge: true },
      orderBy: { earnedAt: "desc" },
      take: 8,
    });

    // Weekly progress — modules completed per day for last 7 days
    const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const weeklyProgress = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);

      const count = await prisma.module.count({
        where: {
          course: { userId: user.id },
          completedAt: {
            gte: date,
            lt: nextDate,
          },
        },
      });

      weeklyProgress.push({
        day: weekDays[date.getDay()],
        modules: count,
      });
    }

    return NextResponse.json({
      user: {
        name: user.name,
        xp: user.xp,
        streak: user.streak,
      },
      inProgressCourses,
      completedCourses,
      recentBadges: recentBadges.map((ub) => ({
        id: ub.badge.id,
        name: ub.badge.name,
        description: ub.badge.description,
        iconName: ub.badge.iconName,
        condition: ub.badge.condition,
        xpReward: ub.badge.xpReward,
        earnedAt: ub.earnedAt.toISOString(),
      })),
      weeklyProgress,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json({
      user: { name: "", xp: 0, streak: 0 },
      inProgressCourses: [],
      completedCourses: [],
      recentBadges: [],
      weeklyProgress: [],
    });
  }
}
