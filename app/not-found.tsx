import Link from "next/link";
import { LogoMark } from "@/components/shared/logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-bg text-center">
      <LogoMark size={36} />
      <h1 className="text-[18px] font-semibold">Page not found</h1>
      <p className="text-[13px] text-muted">The page you’re looking for doesn’t exist.</p>
      <Link href="/overview" className="mt-1 rounded-lg bg-accent px-3.5 py-2 text-[13px] font-medium text-white">Back to overview</Link>
    </div>
  );
}
