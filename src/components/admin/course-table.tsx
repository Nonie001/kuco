import { courses } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/card";

export function CourseTable() {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-slate-100 p-5">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">Manage My Courses</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3">คอร์ส</th>
              <th className="px-5 py-3">Focus</th>
              <th className="px-5 py-3">Students</th>
              <th className="px-5 py-3">ราคา</th>
              <th className="px-5 py-3">สถานะ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {courses.map((course) => (
              <tr key={course.slug}>
                <td className="px-5 py-4 font-semibold text-slate-950">{course.title}</td>
                <td className="px-5 py-4 text-slate-600">{course.category}</td>
                <td className="px-5 py-4 text-slate-600">{course.students.toLocaleString()}</td>
                <td className="px-5 py-4 text-slate-600">{formatPrice(course.price)}</td>
                <td className="px-5 py-4">
                  <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">Published</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
