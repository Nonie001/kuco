export const siteConfig = {
  name: "กูจะขายคอร์ส",
  description:
    "เว็บขายคอร์สส่วนตัว สำหรับคอร์สออนไลน์, program, coaching และ digital product ของแบรนด์เดียว",
  nav: [
    { label: "คอร์ส", href: "/courses" },
    { label: "Learning Path", href: "/#learning-path" },
    { label: "ราคา", href: "/pricing" },
    { label: "เรื่องของเรา", href: "/about" },
    { label: "Student Area", href: "/dashboard" },
  ],
};

export const pricingPlans = [
  {
    name: "Starter Course",
    price: "฿2,490",
    description: "คอร์สเดี่ยวสำหรับเริ่มทำ offer แรกให้ชัดและขายง่ายขึ้น",
    features: ["ดูย้อนหลังได้ตลอด", "มี template ให้ใช้", "Lesson notes", "Student dashboard"],
  },
  {
    name: "Course Launch Bundle",
    price: "฿5,900",
    description: "รวมเส้นทางตั้งแต่ idea, offer, content, launch และ sales page",
    features: ["3-course bundle", "Launch checklist", "Sales page framework", "Bonus resource pack"],
    featured: true,
  },
  {
    name: "Coaching Sprint",
    price: "฿18,000",
    description: "สำหรับคนที่อยากได้ feedback ตรง ๆ กับ course idea และ launch plan",
    features: ["1:1 strategy calls", "Offer review", "Launch plan review", "Priority feedback"],
  },
];
