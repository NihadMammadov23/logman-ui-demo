"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsUpDown, PanelLeftClose, PanelLeftOpen, Check, X, LogOut, UserRound, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV, CLINIC_NAME } from "@/lib/constants";
import { Logo } from "@/components/shared/logo";
import { Avatar, Popover, MenuItem } from "@/components/ui/primitives";
import { useShell } from "./shell-context";

function SidebarBody({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  return (
    <>
      {/* Clinic selector */}
      <div className={cn("px-3", collapsed && "px-2")}>
        <Popover
          align="left"
          width={248}
          trigger={({ toggle }) => (
            <button onClick={toggle} className={cn("flex w-full items-center gap-2.5 rounded-lg border border-line bg-white px-2.5 py-2 text-left shadow-[0_1px_2px_rgba(23,25,28,.03)] transition-colors hover:bg-[#fafbfc]", collapsed && "justify-center px-0")}>
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-accent-soft text-[11px] font-semibold text-accent">A</span>
              {!collapsed && (
                <>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-medium leading-tight text-ink">Aurelia Clinic</span>
                    <span className="block truncate text-[11px] leading-tight text-muted">Baku, Azerbaijan</span>
                  </span>
                  <ChevronsUpDown className="size-3.5 text-muted" />
                </>
              )}
            </button>
          )}
        >
          {(close) => (
            <>
              <p className="px-2.5 pb-1 pt-1.5 text-[11px] font-medium uppercase tracking-wide text-muted">Clinics</p>
              <MenuItem active onClick={close} icon={<Check className="size-4 text-accent" />}>{CLINIC_NAME}</MenuItem>
              <MenuItem onClick={close}>Aurelia Dental Studio</MenuItem>
            </>
          )}
        </Popover>
      </div>

      <nav className="scroll-thin mt-4 flex-1 space-y-5 overflow-y-auto px-3">
        {NAV.map((group) => (
          <div key={group.label}>
            {!collapsed ? (
              <p className="mb-1 px-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#9aa1a9]">{group.label}</p>
            ) : (
              <div className="mx-3 mb-2 h-px bg-line" />
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="group/item relative">
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        "flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium transition-colors",
                        collapsed && "justify-center px-0",
                        active
                          ? "border border-white bg-white/80 text-ink shadow-[0_1px_3px_rgba(23,25,28,.08)] backdrop-blur"
                          : "border border-transparent text-[#5c636b] hover:bg-black/[0.035] hover:text-ink"
                      )}
                    >
                      <item.icon className={cn("size-[17px] shrink-0", active ? "text-accent" : "text-[#8a9199]")} strokeWidth={1.8} />
                      {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                      {!collapsed && item.badge && <span className="num rounded-md bg-accent px-1.5 py-px text-[10.5px] font-semibold text-white">{item.badge}</span>}
                    </Link>
                    {collapsed && (
                      <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[12px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover/item:opacity-100">
                        {item.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User */}
      <div className={cn("border-t border-line p-3", collapsed && "p-2")}>
        <Popover
          align="left"
          width={236}
          trigger={({ toggle }) => (
            <button onClick={toggle} className={cn("flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left transition-colors hover:bg-black/[0.035]", collapsed && "justify-center")}>
              <Avatar name="Rashad Mammadov" size={30} />
              {!collapsed && (
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12.5px] font-medium leading-tight">Dr. Rashad Mammadov</span>
                  <span className="block truncate text-[11px] leading-tight text-muted">Medical Director</span>
                </span>
              )}
            </button>
          )}
        >
          {(close) => (
            <>
              <MenuItem icon={<UserRound className="size-4" />} onClick={close}>Profile</MenuItem>
              <MenuItem icon={<Settings className="size-4" />} onClick={close}>Account settings</MenuItem>
              <div className="my-1 h-px bg-line" />
              <Link href="/patient/dashboard" onClick={close} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] hover:bg-black/[0.04]">
                <span className="text-muted"><UserRound className="size-4" /></span>Open patient portal
              </Link>
              <MenuItem icon={<LogOut className="size-4" />} onClick={close}>Sign out</MenuItem>
            </>
          )}
        </Popover>
      </div>
    </>
  );
}

export function Sidebar() {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useShell();
  return (
    <>
      {/* Desktop */}
      <aside className={cn("fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-line bg-[#fbfbfc] transition-[width] duration-200 lg:flex", collapsed ? "w-[68px]" : "w-[248px]")}>
        <div className={cn("flex h-14 items-center justify-between px-4", collapsed && "justify-center px-0")}>
          <Logo collapsed={collapsed} />
          {!collapsed && (
            <button onClick={() => setCollapsed(true)} aria-label="Collapse sidebar" className="rounded-md p-1 text-muted transition-colors hover:bg-black/5 hover:text-ink">
              <PanelLeftClose className="size-4" />
            </button>
          )}
        </div>
        {collapsed && (
          <button onClick={() => setCollapsed(false)} aria-label="Expand sidebar" className="mx-auto mb-3 rounded-md p-1.5 text-muted transition-colors hover:bg-black/5 hover:text-ink">
            <PanelLeftOpen className="size-4" />
          </button>
        )}
        <SidebarBody collapsed={collapsed} />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-[#17191c]/30 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[272px] flex-col bg-[#fbfbfc] shadow-2xl">
            <div className="flex h-14 items-center justify-between px-4">
              <Logo />
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="rounded-md p-1 text-muted hover:bg-black/5"><X className="size-4" /></button>
            </div>
            <SidebarBody collapsed={false} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
