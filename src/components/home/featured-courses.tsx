import { courses } from "@/lib/mock-data";
import { CourseGrid } from "@/components/courses/course-grid";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";

export function FeaturedCourses() {
  return (
    <section className="py-16">
      <PageContainer>
        <SectionHeader
          eyebrow="คอร์สของเรา"
          title="คอร์สที่มาจาก real workflow ไม่ใช่ทฤษฎีลอย ๆ."
          description="ทุกคอร์สคือระบบที่ใช้จริงสำหรับสร้าง launch และขาย digital product แบบเป็นขั้นตอน."
        />
        <div className="mt-10">
          <CourseGrid courses={courses} />
        </div>
      </PageContainer>
    </section>
  );
}
