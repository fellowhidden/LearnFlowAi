import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const topics = await prisma.topic.findMany({
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ topics });
  } catch (error) {
    console.error("Failed to fetch topics:", error);
    // Return default topics if DB is not connected
    const defaultTopics = [
      { id: "1", name: "Finance", slug: "finance", description: "Master personal finance, corporate finance, and financial markets", iconName: "DollarSign", category: "Business" },
      { id: "2", name: "Marketing", slug: "marketing", description: "Learn digital marketing, branding, and growth strategies", iconName: "Megaphone", category: "Business" },
      { id: "3", name: "Product Management", slug: "product-management", description: "Build products people love — from ideation to launch", iconName: "Package", category: "Business" },
      { id: "4", name: "Data Science", slug: "data-science", description: "Analyze data, build models, and extract insights", iconName: "BarChart3", category: "Technology" },
      { id: "5", name: "Programming", slug: "programming", description: "Learn to code from scratch — Python, JavaScript, and more", iconName: "Code2", category: "Technology" },
      { id: "6", name: "Business Strategy", slug: "business-strategy", description: "Strategic thinking, competitive analysis, and business models", iconName: "Target", category: "Business" },
      { id: "7", name: "Psychology", slug: "psychology", description: "Understand human behavior, cognition, and decision-making", iconName: "Brain", category: "Science" },
      { id: "8", name: "Design Thinking", slug: "design-thinking", description: "Human-centered design, UX research, and creative problem solving", iconName: "Lightbulb", category: "Design" },
      { id: "9", name: "Investing", slug: "investing", description: "Stock markets, portfolio theory, and smart investing strategies", iconName: "TrendingUp", category: "Business" },
      { id: "10", name: "Economics", slug: "economics", description: "Micro and macroeconomics — understand how the world works", iconName: "Globe", category: "Science" },
    ];
    return NextResponse.json({ topics: defaultTopics });
  }
}
