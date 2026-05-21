import { PlayCircle } from "lucide-react";

export function VideoPlayer() {
  return (
    <div className="aspect-video rounded-3xl border border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#eff6ff_55%,#f7f3ea_100%)] p-5 shadow-xl shadow-slate-200/70">
      <div className="flex h-full flex-col items-center justify-center text-center">
        <PlayCircle className="size-16 text-sky-600" aria-hidden="true" />
        <p className="mt-5 text-xl font-bold text-slate-950">Video lesson placeholder</p>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
          พื้นที่ lesson player สำหรับ hosted video, notes, resources และ progress ของคอร์ส.
        </p>
      </div>
    </div>
  );
}
