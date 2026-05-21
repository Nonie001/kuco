import Link from "next/link";
import { ChartNoAxesCombined, CreditCard, Library, PlusCircle, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const items = [
  { href: "/admin", label: "Owner Dashboard", icon: ChartNoAxesCombined },
  { href: "/admin/courses", label: "Manage My Courses", icon: Library },
  { href: "/admin/courses", label: "Orders", icon: CreditCard },
  { href: "/admin/courses", label: "Students", icon: Users },
  { href: "/admin/courses", label: "สร้างคอร์สใหม่", icon: PlusCircle },
];

export function AdminSidebar() {
  return (
    <Card className="h-fit p-3">
      <nav className="grid gap-1">
        {items.map((item) => (
          <Link
            key={`${item.href}-${item.label}`}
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
