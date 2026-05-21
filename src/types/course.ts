import type { LucideIcon } from "lucide-react";

export type Lesson = {
  slug: string;
  title: string;
  duration: string;
  isPreview?: boolean;
};

export type Module = {
  title: string;
  lessons: Lesson[];
};

export type Instructor = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export type Course = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  students: number;
  rating: number;
  reviews: number;
  price: number;
  accent: string;
  coverImage: string;
  icon: LucideIcon;
  outcomes: string[];
  audience: string[];
  modules: Module[];
  instructor: Instructor;
};

export type CourseProgress = {
  courseSlug: string;
  progress: number;
  currentLessonSlug: string;
  lastWatched: string;
};
