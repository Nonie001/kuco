import {
  BookOpen,
  Bot,
  ChartNoAxesCombined,
  Code2,
  Lightbulb,
  Rocket,
  Trophy,
  Users,
} from "lucide-react";
import type { Course, CourseProgress } from "@/types/course";
import type { Enrollment } from "@/types/user";

export const courses: Course[] = [
  {
    slug: "creator-course-system",
    title: "Course Offer System",
    subtitle: "จัด offer คอร์สให้คนเข้าใจ เชื่อใจ และอยากซื้อ",
    description:
      "คอร์ส step-by-step สำหรับเปลี่ยนความรู้ของคุณให้เป็น digital product ที่มี promise ชัด curriculum แน่น และ sales angle ที่ไม่ขายฝัน",
    category: "Course Building",
    level: "Beginner",
    duration: "5 ชม. 40 นาที",
    students: 2840,
    rating: 4.9,
    reviews: 392,
    price: 2490,
    accent: "bg-sky-500",
    coverImage: "/course-mockups/creator-course-system.svg",
    icon: Lightbulb,
    outcomes: [
      "หา result ที่คอร์สของคุณช่วยคนเรียนได้จริง",
      "วาง curriculum ให้เรียนง่ายและจบได้",
      "เขียน offer ให้ตรง ใช้ได้จริง และน่าเชื่อ",
      "ขึ้นโครง sales page แรกของคอร์สได้",
    ],
    audience: ["Creator ที่มีประสบการณ์จริง", "Freelancer", "Coach", "Solo founder"],
    modules: [
      {
        title: "Offer clarity",
        lessons: [
          { slug: "course-promise", title: "เขียน course promise ให้ชัด", duration: "12 นาที", isPreview: true },
          { slug: "buyer-map", title: "Map ปัญหาของ buyer", duration: "18 นาที" },
        ],
      },
      {
        title: "Course structure",
        lessons: [
          { slug: "lesson-design", title: "ออกแบบ lesson ที่คนเรียนจบ", duration: "21 นาที" },
          { slug: "launch-kit", title: "เตรียม launch assets", duration: "26 นาที" },
        ],
      },
    ],
    instructor: {
      name: "Anas",
      role: "Course builder และ creator operator",
      initials: "AN",
      bio: "ผมสร้างระบบ practical สำหรับเปลี่ยนประสบการณ์ให้เป็น digital product โดยไม่ต้อง hype ไม่ต้อง fake urgency และไม่ต้องเล่นบท guru",
    },
  },
  {
    slug: "ai-workflow-mastery",
    title: "AI Content Workflow",
    subtitle: "ใช้ AI วางแผน ผลิต และปรับ content โดยไม่เสีย voice ของตัวเอง",
    description:
      "คอร์ส workflow สำหรับ creator ที่อยากใช้ AI ทำ research, content planning, production และ quality check แบบใช้งานจริง",
    category: "AI Workflow",
    level: "Intermediate",
    duration: "7 ชม. 10 นาที",
    students: 3912,
    rating: 4.8,
    reviews: 518,
    price: 3290,
    accent: "bg-emerald-500",
    coverImage: "/course-mockups/ai-workflow-mastery.svg",
    icon: Bot,
    outcomes: [
      "สร้าง AI workflow สำหรับ content creation",
      "ทำ quality check ให้ output ยังมีคุณภาพ",
      "แตกหนึ่ง idea เป็น content assets หลายแบบ",
      "แพ็ก workflow ให้กลายเป็น digital product ที่ขายได้",
    ],
    audience: ["Creator", "Freelancer", "Consultant", "ทีมเล็ก"],
    modules: [
      {
        title: "Workflow foundations",
        lessons: [
          { slug: "workflow-map", title: "Map workflow ที่ leverage สูง", duration: "15 นาที", isPreview: true },
          { slug: "quality-loop", title: "สร้าง quality loop", duration: "24 นาที" },
        ],
      },
      {
        title: "Content engine",
        lessons: [
          { slug: "client-delivery", title: "เปลี่ยน workflow เป็น deliverables", duration: "31 นาที" },
          { slug: "automation-stack", title: "เลือก AI stack แบบ lean", duration: "28 นาที" },
        ],
      },
    ],
    instructor: {
      name: "Anas",
      role: "AI workflow operator",
      initials: "AN",
      bio: "ผมโฟกัสระบบ AI ที่ช่วยให้ creative work เร็วขึ้น แต่ยังไม่ generic และยังเป็นเสียงของคนทำจริง",
    },
  },
  {
    slug: "developer-teaching-lab",
    title: "Technical Teaching Lab",
    subtitle: "สอนเรื่อง technical ยาก ๆ ให้คนตามทันและเอาไปทำต่อได้",
    description:
      "สำหรับ developer และ technical creator ที่อยากเปลี่ยน expertise ให้เป็น workshop, tutorial หรือ paid learning product",
    category: "Technical Teaching",
    level: "Advanced",
    duration: "6 ชม. 25 นาที",
    students: 1760,
    rating: 4.9,
    reviews: 244,
    price: 2990,
    accent: "bg-orange-400",
    coverImage: "/course-mockups/developer-teaching-lab.svg",
    icon: Code2,
    outcomes: [
      "อธิบาย technical concept โดยไม่ overload คนเรียน",
      "ออกแบบ project-based lesson ที่มี constraint ชัด",
      "อัด technical demo ให้ calm และ useful",
      "สร้าง teaching assets ที่เอาไปใช้ซ้ำได้",
    ],
    audience: ["Developer", "Technical founder", "Workshop teacher", "Indie hacker"],
    modules: [
      {
        title: "Teaching architecture",
        lessons: [
          { slug: "mental-models", title: "สร้าง mental model ให้คนเรียน", duration: "19 นาที", isPreview: true },
          { slug: "project-scaffolds", title: "ออกแบบ project scaffold", duration: "30 นาที" },
        ],
      },
      {
        title: "Delivery",
        lessons: [
          { slug: "recording-flow", title: "อัด technical lesson ให้ดูง่าย", duration: "22 นาที" },
          { slug: "debugging-live", title: "รับมือ bug ตอนสอน", duration: "18 นาที" },
        ],
      },
    ],
    instructor: {
      name: "Anas",
      role: "Frontend engineer และ educator",
      initials: "AN",
      bio: "ผมช่วยคนสาย technical อธิบายงานซับซ้อนให้มี structure ชัด อ่านง่าย ดูดี และไม่หลุดจากโลกจริง",
    },
  },
];

export const stats = [
  { label: "นักเรียนที่ช่วยไปแล้ว", value: "3,200+", icon: Users },
  { label: "Practical lessons", value: "80+", icon: BookOpen },
  { label: "Templates included", value: "24", icon: Trophy },
  { label: "Student projects shipped", value: "640+", icon: ChartNoAxesCombined },
];

export const testimonials = [
  {
    quote: "บทเรียนตรงและ practical มาก จากความรู้ที่เคยกระจัดกระจาย ตอนนี้เริ่มเห็นแล้วว่าจะทำเป็นคอร์สที่คนเข้าใจได้ยังไง",
    name: "June",
    role: "Freelance brand strategist",
  },
  {
    quote: "ไม่มี fake guru energy เลย คอร์สช่วยให้ผมทำ offer, sales page และ launch plan ที่ตามได้จริง",
    name: "Tee",
    role: "Developer educator",
  },
  {
    quote: "เว็บและคอร์สดู premium แต่ยัง honest อยู่ templates ช่วยลดเวลาคิดวนไปหลายสัปดาห์",
    name: "Prae",
    role: "AI workflow consultant",
  },
];

export const learningPath = [
  { step: "01", title: "Beginner", description: "เคลียร์ course idea และ result ที่คุณช่วยคนเรียนได้จริง", icon: Lightbulb },
  { step: "02", title: "Build", description: "สร้าง curriculum, lesson flow, templates และ student experience ที่ไม่รก", icon: BookOpen },
  { step: "03", title: "Launch", description: "เขียน offer, sales page, launch content และ buyer journey แบบเรียบง่าย", icon: Rocket },
  { step: "04", title: "Sell", description: "ปรับ conversion เก็บ testimonials และทำให้คอร์สกลายเป็น real asset", icon: ChartNoAxesCombined },
];

export const progress: CourseProgress[] = [
  { courseSlug: "creator-course-system", progress: 68, currentLessonSlug: "lesson-design", lastWatched: "วันนี้" },
  { courseSlug: "ai-workflow-mastery", progress: 34, currentLessonSlug: "quality-loop", lastWatched: "เมื่อวาน" },
];

export const enrollments: Enrollment[] = [
  { id: "ORD-1029", student: "Mai S.", course: "AI Content Workflow", date: "21 May", amount: "฿3,290" },
  { id: "ORD-1028", student: "Kit P.", course: "Course Offer System", date: "21 May", amount: "฿2,490" },
  { id: "ORD-1027", student: "Non T.", course: "Technical Teaching Lab", date: "20 May", amount: "฿2,990" },
];
