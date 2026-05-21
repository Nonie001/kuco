import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { PageContainer } from "@/components/shared/page-container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <PageContainer className="flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-sky-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button href="/login" variant="ghost">
            เข้าสู่ระบบ
          </Button>
          <Button href="/courses">ดูคอร์ส</Button>
        </div>
        <Button href="/courses" variant="secondary" className="px-3 md:hidden" aria-label="Open navigation">
          <Menu className="size-5" aria-hidden="true" />
        </Button>
      </PageContainer>
    </header>
  );
}
