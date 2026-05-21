import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "เข้าสู่ระบบ" };

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-14">
        <Card className="w-full max-w-md p-7">
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">กลับมาเรียนต่อ</h1>
          <p className="mt-2 text-sm text-slate-600">เข้าสู่ระบบเพื่อดูคอร์สที่ซื้อไว้และ lesson progress ของคุณ.</p>
          <form className="mt-6 grid gap-4">
            <input className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-sky-500" placeholder="Email" type="email" />
            <input className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-sky-500" placeholder="Password" type="password" />
            <Button type="submit" className="w-full">เข้าสู่ระบบ</Button>
          </form>
          <p className="mt-5 text-sm text-slate-600">
            ยังไม่มี account? <Link href="/register" className="font-semibold text-sky-700">สมัครเรียน</Link>
          </p>
        </Card>
      </main>
    </>
  );
}
