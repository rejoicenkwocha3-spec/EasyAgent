import Link from "next/link";
export default function Logo({ light = false, size = 34 }: { light?: boolean; size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="EasyAgent home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" width={size} height={size} style={{ height: size, width: "auto" }} />
      <span className={`font-sans text-[22px] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>EasyAgent</span>
    </Link>
  );
}
