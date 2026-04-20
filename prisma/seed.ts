import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const topics = [
  {
    name: "Finance",
    slug: "finance",
    description: "Master personal finance, corporate finance, and financial markets",
    iconName: "DollarSign",
    category: "Business",
  },
  {
    name: "Marketing",
    slug: "marketing",
    description: "Learn digital marketing, branding, and growth strategies",
    iconName: "Megaphone",
    category: "Business",
  },
  {
    name: "Product Management",
    slug: "product-management",
    description: "Build products people love — from ideation to launch",
    iconName: "Package",
    category: "Business",
  },
  {
    name: "Data Science",
    slug: "data-science",
    description: "Analyze data, build models, and extract insights",
    iconName: "BarChart3",
    category: "Technology",
  },
  {
    name: "Programming",
    slug: "programming",
    description: "Learn to code from scratch — Python, JavaScript, and more",
    iconName: "Code2",
    category: "Technology",
  },
  {
    name: "Business Strategy",
    slug: "business-strategy",
    description: "Strategic thinking, competitive analysis, and business models",
    iconName: "Target",
    category: "Business",
  },
  {
    name: "Psychology",
    slug: "psychology",
    description: "Understand human behavior, cognition, and decision-making",
    iconName: "Brain",
    category: "Science",
  },
  {
    name: "Design Thinking",
    slug: "design-thinking",
    description: "Human-centered design, UX research, and creative problem solving",
    iconName: "Lightbulb",
    category: "Design",
  },
  {
    name: "Investing",
    slug: "investing",
    description: "Stock markets, portfolio theory, and smart investing strategies",
    iconName: "TrendingUp",
    category: "Business",
  },
  {
    name: "Economics",
    slug: "economics",
    description: "Micro and macroeconomics — understand how the world works",
    iconName: "Globe",
    category: "Science",
  },
];

const badges = [
  {
    name: "First Steps",
    description: "Complete your first module",
    iconName: "Footprints",
    condition: "complete_first_module",
    xpReward: 50,
  },
  {
    name: "Quiz Master",
    description: "Score 100% on any quiz",
    iconName: "Award",
    condition: "perfect_quiz",
    xpReward: 100,
  },
  {
    name: "Course Completer",
    description: "Complete an entire course",
    iconName: "GraduationCap",
    condition: "complete_course",
    xpReward: 500,
  },
  {
    name: "7-Day Streak",
    description: "Learn for 7 days in a row",
    iconName: "Flame",
    condition: "streak_7",
    xpReward: 200,
  },
  {
    name: "Knowledge Seeker",
    description: "Start 3 different courses",
    iconName: "BookOpen",
    condition: "start_3_courses",
    xpReward: 150,
  },
  {
    name: "Quick Learner",
    description: "Complete 5 modules in one day",
    iconName: "Zap",
    condition: "modules_5_day",
    xpReward: 200,
  },
  {
    name: "Perfectionist",
    description: "Score 100% on 5 different quizzes",
    iconName: "Star",
    condition: "perfect_quiz_5",
    xpReward: 300,
  },
  {
    name: "30-Day Warrior",
    description: "Maintain a 30-day learning streak",
    iconName: "Shield",
    condition: "streak_30",
    xpReward: 1000,
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Seed topics
  for (const topic of topics) {
    await prisma.topic.upsert({
      where: { slug: topic.slug },
      update: topic,
      create: topic,
    });
  }
  console.log(`✅ Seeded ${topics.length} topics`);

  // Seed badges
  for (const badge of badges) {
    await prisma.badge.upsert({
      where: { name: badge.name },
      update: badge,
      create: badge,
    });
  }
  console.log(`✅ Seeded ${badges.length} badges`);

  console.log("🎉 Seeding complete!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
