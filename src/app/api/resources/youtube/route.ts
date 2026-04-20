import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { searchYouTubeVideos } from "@/lib/youtube";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const moduleId = searchParams.get("moduleId");

    if (!moduleId) {
      return NextResponse.json({ error: "moduleId required" }, { status: 400 });
    }

    // Check cached videos
    const existingVideos = await prisma.youTubeResource.findMany({
      where: { moduleId },
    });

    if (existingVideos.length > 0) {
      return NextResponse.json({
        videos: existingVideos.map((v) => ({
          videoId: v.videoId,
          title: v.title,
          channelName: v.channelName,
          thumbnailUrl: v.thumbnailUrl,
          duration: v.duration,
          publishedAt: v.publishedAt?.toISOString() || "",
        })),
      });
    }

    // Fetch from YouTube API
    const module = await prisma.module.findUnique({
      where: { id: moduleId },
      include: { course: { include: { topic: true } } },
    });

    if (!module) {
      return NextResponse.json({ videos: [] });
    }

    const topicName = module.course.topic?.name || module.course.customTopic || "";
    const searchQuery = `${topicName} ${module.title}`;

    const videos = await searchYouTubeVideos(searchQuery, 5);

    // Cache results in DB
    if (videos.length > 0) {
      await prisma.youTubeResource.createMany({
        data: videos.map((v) => ({
          moduleId,
          videoId: v.videoId,
          title: v.title,
          channelName: v.channelName,
          thumbnailUrl: v.thumbnailUrl,
          duration: v.duration,
          publishedAt: v.publishedAt ? new Date(v.publishedAt) : null,
        })),
      });
    }

    return NextResponse.json({ videos });
  } catch (error) {
    console.error("YouTube resource error:", error);
    return NextResponse.json({ videos: [] });
  }
}
