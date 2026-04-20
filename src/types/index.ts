// ==========================================
// TypeScript Types & Interfaces
// ==========================================

// ---- Assessment ----

export interface AssessmentQuestion {
  id: number;
  question: string;
  type: "mcq" | "true_false";
  options: string[];
  correctIndex: number;
  difficulty: "beginner" | "intermediate" | "advanced";
}

export interface AssessmentResult {
  level: "ABSOLUTE_BEGINNER" | "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  score: number;
  summary: string;
  strengths: string[];
  gaps: string[];
  suggestedStartModule: number;
}

// ---- Course ----

export interface CourseStructure {
  courseTitle: string;
  modules: ModuleStructure[];
}

export interface ModuleStructure {
  order: number;
  title: string;
  summary: string;
  keyConcepts: string[];
  estimatedMinutes: number;
}

// ---- Quiz ----

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizData {
  questions: QuizQuestion[];
}

// ---- YouTube ----

export interface YouTubeVideoData {
  videoId: string;
  title: string;
  channelName: string;
  thumbnailUrl: string;
  duration: string | null;
  publishedAt: string;
}

// ---- API Responses ----

export interface TopicData {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  category: string;
}

export interface CourseData {
  id: string;
  userId: string;
  topicId: string | null;
  customTopic: string | null;
  level: string;
  status: string;
  totalModules: number;
  completedModules: number;
  xpEarned: number;
  createdAt: string;
  updatedAt: string;
  topic: TopicData | null;
  modules: ModuleData[];
}

export interface ModuleData {
  id: string;
  courseId: string;
  order: number;
  title: string;
  summary: string;
  keyConcepts: string[];
  content: string | null;
  status: string;
  estimatedMinutes: number;
  completedAt: string | null;
}

export interface BadgeData {
  id: string;
  name: string;
  description: string;
  iconName: string;
  condition: string;
  xpReward: number;
  earnedAt?: string;
}

export interface UserProfileData {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  xp: number;
  streak: number;
  plan: string;
  badges: BadgeData[];
  coursesCount: number;
  completedCoursesCount: number;
}

export interface DashboardData {
  user: {
    name: string;
    xp: number;
    streak: number;
  };
  inProgressCourses: CourseData[];
  completedCourses: CourseData[];
  recentBadges: BadgeData[];
  weeklyProgress: { day: string; modules: number }[];
}
