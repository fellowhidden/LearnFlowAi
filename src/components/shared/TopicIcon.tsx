"use client";

import {
  DollarSign, Megaphone, Package, BarChart3, Code2,
  Target, Brain, Lightbulb, TrendingUp, Globe,
  BookOpen, GraduationCap, Briefcase, Palette,
  Cpu, Database, PenTool, Users, Rocket,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  DollarSign,
  Megaphone,
  Package,
  BarChart3,
  Code2,
  Target,
  Brain,
  Lightbulb,
  TrendingUp,
  Globe,
  BookOpen,
  GraduationCap,
  Briefcase,
  Palette,
  Cpu,
  Database,
  PenTool,
  Users,
  Rocket,
};

interface TopicIconProps {
  name: string;
  className?: string;
}

export function TopicIcon({ name, className = "w-6 h-6" }: TopicIconProps) {
  const Icon = iconMap[name] || BookOpen;
  return <Icon className={className} />;
}
