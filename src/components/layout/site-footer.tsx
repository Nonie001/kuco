import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { PageContainer } from "@/components/shared/page-container";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <PageContainer className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
            เว็บคอร์สส่วนตัวสำหรับ practical lessons, templates, coaching และ digital products จากแบรนด์เดียว.
          </p>
        </div>
        <nav className="flex flex-wrap gap-5 text-sm font-semibold text-slate-600">
          <Link href="/courses" className="hover:text-sky-700">
            คอร์ส
          </Link>
          <Link href="/pricing" className="hover:text-sky-700">
            ราคา
          </Link>
          <Link href="/about" className="hover:text-sky-700">
            About
          </Link>
          <Link href="/admin" className="hover:text-sky-700">
            Admin
          </Link>
        </nav>
      </PageContainer>
    </footer>
  );
}
