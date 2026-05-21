import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "สมัครเรียน" };

export default function RegisterPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-14">
        <Card className="w-full max-w-md p-7">
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">สร้าง student account</h1>
          <p className="mt-2 text-sm text-slate-600">เก็บคอร์ส, templates, progress และ future certificates ไว้ในที่เดียว.</p>
          <form className="mt-6 grid gap-4">
            <input className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-sky-500" placeholder="Name" />
            <input className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-sky-500" placeholder="Email" type="email" />
            <input className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-sky-500" placeholder="Password" type="password" />
            <Button type="submit" className="w-full">สมัครเรียน</Button>
          </form>
          <p className="mt-5 text-sm text-slate-600">
            มี account แล้ว? <Link href="/login" className="font-semibold text-sky-700">เข้าสู่ระบบ</Link>
          </p>
        </Card>
      </main>
    </>
  );
}
