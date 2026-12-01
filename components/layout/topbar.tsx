"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, ChevronRight, ChevronDown, Menu, Plus, Search, Building2, Check, CalendarPlus, UserPlus, FileText, Receipt, UserRound, LogOut, Settings, CalendarDays, Command } from "lucide-react";
import { Button, Popover, MenuItem, Avatar } from "@/components/ui/primitives";
import { ROUTE_TITLES, TODAY } from "@/lib/constants";
import { branches, patients, staff, fmtDate, notifications } from "@/data/mock-data";
import { useShell } from "./shell-context";
import { cn } from "@/lib/utils";

function useCrumbs() {
  const pathname = usePathname();
  const [root, id] = pathname.split("/").filter(Boolean);
  const crumbs: { label: string; href?: string }[] = [{ label: "Aurelia", href: "/overview" }];
  if (!root) return crumbs;
  crumbs.push({ label: ROUTE_TITLES[root] ?? root, href: id ? `/${root}` : undefined });
  if (id) {
    const name = root === "patients" ? patients.find((p) => p.id === id)?.name : root === "staff" ? staff.find((s) => s.id === id)?.name : root === "branches" ? branches.find((b) => b.id === id)?.name : id;
    crumbs.push({ label: name ?? id });
  }
  return crumbs;
}

function GlobalSearch() {
  const [q, setQ] = React.useState("");
  const [focus, setFocus] = React.useState(false);
  const router = useRouter();
  const ref = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        ref.current?.focus();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);
  const results = q.trim()
    ? [
        ...patients.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())).slice(0, 4).map((p) => ({ label: p.name, sub: "Patient", href: `/patients/${p.id}` })),
        ...staff.filter((s) => s.name.toLowerCase().includes(q.toLowerCase())).slice(0, 3).map((s) => ({ label: s.name, sub: s.specialization, href: `/staff/${s.id}` })),
      ]
    : [];
  return (
    <div className="relative hidden w-full max-w-[360px] md:block">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
      <input
        ref={ref}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setTimeout(() => setFocus(false), 120)}
        placeholder="Search patients, staff, invoices…"
        className="h-10 w-full rounded-full border border-white/80 bg-white/65 pl-10 pr-14 text-[13px] shadow-[0_2px_10px_-4px_rgba(30,50,90,.12)] backdrop-blur placeholder:text-[#a3a9b0] focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/10"
      />
      <kbd className="pointer-events-none absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-0.5 rounded-full border border-line bg-white/60 px-1.5 py-0.5 text-[10.5px] font-medium text-muted">
        <Command className="size-2.5" />K
      </kbd>
      {focus && q.trim() && (
        <div className="glass absolute left-0 right-0 top-full z-50 mt-2 rounded-2xl p-1.5">
          {results.length === 0 ? (
            <p className="px-3 py-4 text-center text-[12.5px] text-muted">No results for “{q}”</p>
          ) : (
            results.map((r) => (
              <button key={r.href} onMouseDown={() => router.push(r.href)} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-black/[0.04]">
                <Avatar name={r.label} size={24} />
                <span className="flex-1 text-[13px]">{r.label}</span>
                <span className="text-[11.5px] text-muted">{r.sub}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export function Topbar() {
  const crumbs = useCrumbs();
  const { branch, setBranch, setMobileOpen, setNewAppt, setNewPatient, collapsed } = useShell();
  const router = useRouter();
  const branchLabel = branch === "all" ? "All branches" : branches.find((b) => b.id === branch)!.name;
  const unread = notifications.filter((n) => n.unread);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-20 bg-[#e9edf3]/55 backdrop-blur-xl transition-[padding] duration-200", collapsed ? "lg:pl-[92px]" : "lg:pl-[260px]")}>
      <div className="flex h-16 items-center gap-3 px-4 lg:px-6">
        <button onClick={() => setMobileOpen(true)} aria-label="Open menu" className="rounded-md p-1.5 text-muted hover:bg-black/5 lg:hidden">
          <Menu className="size-5" />
        </button>

        <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-1.5 text-[13px] xl:flex">
          {crumbs.map((c, i) => (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight className="size-3.5 text-[#c0c5cb]" />}
              {c.href ? (
                <Link href={c.href} className="text-muted hover:text-ink">{c.label}</Link>
              ) : (
                <span className="truncate font-medium text-ink">{c.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <span className="truncate text-[14px] font-semibold tracking-tight xl:hidden">{crumbs[crumbs.length - 1].label}</span>

        <div className="flex flex-1 justify-center px-2">
          <GlobalSearch />
        </div>

        <div className="flex items-center gap-2">
          <span className="num hidden items-center gap-1.5 rounded-lg px-2 text-[12.5px] text-muted 2xl:flex">
            <CalendarDays className="size-3.5" />
            {fmtDate(TODAY, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
          </span>

          <Popover
            width={236}
            trigger={({ toggle }) => (
              <Button size="sm" onClick={toggle} className="hidden sm:inline-flex">
                <Building2 className="size-3.5 text-muted" />
                <span className="max-w-[110px] truncate">{branchLabel}</span>
                <ChevronDown className="size-3.5 text-muted" />
              </Button>
            )}
          >
            {(close) => (
              <>
                <MenuItem active={branch === "all"} icon={branch === "all" ? <Check className="size-4 text-accent" /> : <span className="size-4" />} onClick={() => { setBranch("all"); close(); }}>All branches</MenuItem>
                {branches.map((b) => (
                  <MenuItem key={b.id} active={branch === b.id} icon={branch === b.id ? <Check className="size-4 text-accent" /> : <span className="size-4" />} onClick={() => { setBranch(b.id); close(); }}>{b.name}</MenuItem>
                ))}
              </>
            )}
          </Popover>

          <Popover
            width={340}
            trigger={({ toggle }) => (
              <button onClick={toggle} aria-label="Notifications" className="relative flex size-10 items-center justify-center rounded-full border border-white/80 bg-white/65 text-muted shadow-[0_2px_10px_-4px_rgba(30,50,90,.12)] backdrop-blur transition-colors hover:bg-white hover:text-ink">
                <Bell className="size-4" />
                {unread.length > 0 && <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-danger ring-2 ring-white" />}
              </button>
            )}
          >
            {(close) => (
              <>
                <div className="flex items-center justify-between px-2.5 pb-1 pt-1.5">
                  <p className="text-[13px] font-semibold">Notifications</p>
                  <span className="num rounded-md bg-accent-soft px-1.5 py-0.5 text-[11px] font-medium text-accent">{unread.length} new</span>
                </div>
                {notifications.slice(0, 4).map((n) => (
                  <button key={n.id} onClick={() => { close(); router.push("/notifications"); }} className="flex w-full gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-black/[0.04]">
                    <span className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", n.unread ? "bg-accent" : "bg-transparent")} />
                    <span className="min-w-0">
                      <span className="block text-[12.5px] font-medium">{n.title}</span>
                      <span className="line-clamp-2 text-[12px] text-muted">{n.body}</span>
                      <span className="mt-0.5 block text-[11px] text-[#a3a9b0]">{n.time}</span>
                    </span>
                  </button>
                ))}
                <Link href="/notifications" onClick={close} className="mt-1 block rounded-lg px-2.5 py-2 text-center text-[12.5px] font-medium text-accent hover:bg-black/[0.04]">View all notifications</Link>
              </>
            )}
          </Popover>

          <Popover
            width={220}
            trigger={({ toggle }) => (
              <Button variant="primary" size="sm" onClick={toggle}>
                <Plus className="size-3.5" />
                <span className="hidden sm:inline">New</span>
              </Button>
            )}
          >
            {(close) => (
              <>
                <MenuItem icon={<CalendarPlus className="size-4" />} onClick={() => { close(); setNewAppt(true); }}>New appointment</MenuItem>
                <MenuItem icon={<UserPlus className="size-4" />} onClick={() => { close(); setNewPatient(true); }}>New patient</MenuItem>
                <MenuItem icon={<FileText className="size-4" />} onClick={() => { close(); router.push("/invoices"); }}>Create invoice</MenuItem>
                <MenuItem icon={<Receipt className="size-4" />} onClick={() => { close(); router.push("/expenses"); }}>Add expense</MenuItem>
              </>
            )}
          </Popover>

          <Popover
            width={232}
            trigger={({ toggle }) => (
              <button onClick={toggle} aria-label="Account" className="rounded-full ring-offset-2 transition hover:ring-2 hover:ring-line">
                <Avatar name="Rashad Mammadov" size={40} />
              </button>
            )}
          >
            {(close) => (
              <>
                <div className="px-2.5 pb-2 pt-1.5">
                  <p className="text-[13px] font-semibold">Dr. Rashad Mammadov</p>
                  <p className="text-[12px] text-muted">r.mammadov@aurelia.az</p>
                </div>
                <div className="mb-1 h-px bg-line" />
                <MenuItem icon={<UserRound className="size-4" />} onClick={() => { close(); router.push("/settings"); }}>My profile</MenuItem>
                <MenuItem icon={<Settings className="size-4" />} onClick={() => { close(); router.push("/settings"); }}>Settings</MenuItem>
                <MenuItem icon={<UserRound className="size-4" />} onClick={() => { close(); router.push("/patient/dashboard"); }}>Patient portal</MenuItem>
                <div className="my-1 h-px bg-line" />
                <MenuItem icon={<LogOut className="size-4" />} onClick={close}>Sign out</MenuItem>
              </>
            )}
          </Popover>
        </div>
      </div>
    </header>
  );
}
