"use client";

import * as React from "react";
import { Bell, CalendarClock, CheckCheck, CreditCard, Server, UserPlus } from "lucide-react";
import { Button, Card, Tabs } from "@/components/ui/primitives";
import { PageHeader } from "@/components/shared/page";
import { cn } from "@/lib/utils";
import { notifications, type Notif } from "@/data/mock-data";

const icons = { Appointments: CalendarClock, Payments: CreditCard, Patients: UserPlus, System: Server };
type Tab = "All" | Notif["kind"];

export function NotificationsPage() {
  const [items, setItems] = React.useState(notifications);
  const [tab, setTab] = React.useState<Tab>("All");
  const rows = tab === "All" ? items : items.filter((n) => n.kind === tab);
  const unread = items.filter((n) => n.unread).length;
  const cats: Tab[] = ["All", "Appointments", "Payments", "Patients", "System"];
  return (
    <>
      <PageHeader title="Notifications" sub={`${unread} unread`} actions={<Button onClick={() => setItems((l) => l.map((n) => ({ ...n, unread: false })))}><CheckCheck className="size-3.5 text-muted" />Mark all as read</Button>} />
      <Card className="overflow-hidden">
        <Tabs className="px-2" value={tab} onChange={setTab} tabs={cats.map((c) => ({ id: c, label: c, count: c === "All" ? items.length : items.filter((n) => n.kind === c).length }))} />
        <ul>
          {rows.map((n) => {
            const Icon = icons[n.kind] ?? Bell;
            return (
              <li key={n.id}>
                <button onClick={() => setItems((l) => l.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))} className={cn("flex w-full items-start gap-3.5 border-b border-line px-5 py-4 text-left transition-colors last:border-b-0 hover:bg-[#fafbfc]", n.unread && "bg-accent-soft/20")}>
                  <span className={cn("mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg", n.unread ? "bg-accent-soft text-accent" : "bg-black/[0.04] text-muted")}><Icon className="size-4" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2"><span className="text-[13.5px] font-medium">{n.title}</span>{n.unread && <span className="size-1.5 rounded-full bg-accent" />}</span>
                    <span className="mt-0.5 block text-[13px] text-muted">{n.body}</span>
                  </span>
                  <span className="shrink-0 text-[12px] text-[#a3a9b0]">{n.time}</span>
                </button>
              </li>
            );
          })}
          {rows.length === 0 && <li className="py-16 text-center text-[13px] text-muted">You’re all caught up.</li>}
        </ul>
      </Card>
    </>
  );
}
