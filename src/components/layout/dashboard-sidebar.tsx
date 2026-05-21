import Link from "next/link";
import { BookOpen, LayoutDashboard, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";

const items = [
  { href: "/dashboard", label: "ภาพรวม", icon: LayoutDashboard },
  { href: "/dashboard/my-learning", label: "My Learning", icon: BookOpen },
  { href: "/courses", label: "คอร์สถัดไป", icon: Trophy },
];

export function DashboardSidebar() {
  return (
    <Card className="h-fit p-3">
      <nav className="grid gap-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-sky-50 hover:text-sky-800"
          >
            <item.icon className="size-4" aria-hidden="true" />
            {item.label}
          </Link>
        ))}
      </nav>
    </Card>
  );
}
