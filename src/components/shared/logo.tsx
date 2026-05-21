import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 font-bold tracking-tight">
      <span className="flex size-8 items-center justify-center rounded-md bg-sky-600 text-sm text-white shadow-sm shadow-sky-600/20">
        กู
      </span>
      <span>กูจะขายคอร์ส</span>
    </Link>
  );
}
