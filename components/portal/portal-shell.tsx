"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, LogOut } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Avatar } from "@/components/ui/primitives";
import { PORTAL_NAV } from "@/lib/constants";
import { portalPatient } from "@/data/mock-data";
import { cn } from "@/lib/utils";

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <header className="sticky top-3 z-30 mx-3 mt-3 md:mx-auto md:max-w-[1080px]"><div className="glass-card rounded-full">
        <div className="flex h-14 items-center gap-6 px-4 md:px-5">
          <Logo />
          <nav className="hidden flex-1 items-center gap-1 md:flex">
            {PORTAL_NAV.map((n) => {
              const active = pathname === n.href;
              return (
                <Link key={n.href} href={n.href} className={cn("flex h-9 items-center gap-2 rounded-full px-3.5 text-[13px] font-medium transition-colors", active ? "bg-white/90 text-accent shadow-[0_2px_10px_-3px_rgba(30,50,90,.15)]" : "text-[#4d5664] hover:bg-white/50 hover:text-ink")}>
                  <n.icon className="size-4" strokeWidth={1.8} />{n.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <button aria-label="Notifications" className="relative rounded-lg p-2 text-muted hover:bg-black/5"><Bell className="size-4" /><span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-danger" /></button>
            <Avatar name={portalPatient.name} size={30} />
            <Link href="/overview" aria-label="Back to clinic view" title="Switch to clinic view" className="rounded-lg p-2 text-muted hover:bg-black/5"><LogOut className="size-4" /></Link>
          </div>
        </div>
      </div></header>
      <main className="mx-auto max-w-[1080px] px-4 py-6 md:px-6 md:py-8">{children}</main>

      {/* Mobile bottom nav */}
      <nav className="glass fixed inset-x-3 bottom-3 z-30 flex justify-around rounded-2xl p-1.5 md:hidden">
        {PORTAL_NAV.map((n) => {
          const active = pathname === n.href;
          return (
            <Link key={n.href} href={n.href} className={cn("flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10.5px] font-medium", active ? "bg-accent-soft/70 text-accent" : "text-muted")}>
              <n.icon className="size-[18px]" strokeWidth={1.8} />{n.label.replace("My ", "").replace("Medical ", "")}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
