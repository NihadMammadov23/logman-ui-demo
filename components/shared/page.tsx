"use client";

import * as React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, Badge, type Tone } from "@/components/ui/primitives";
import type { ApptStatus } from "@/data/mock-data";

export function PageHeader({ title, sub, actions, className }: { title: string; sub?: string; actions?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div>
        <h1 className="text-[24px] font-semibold tracking-tight text-ink">{title}</h1>
        {sub && <p className="mt-0.5 text-[13px] text-muted">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Stat({ label, value, delta, invert, sub, spark }: { label: string; value: string; delta?: number; invert?: boolean; sub?: string; spark?: number[] }) {
  const good = delta === undefined ? true : invert ? delta < 0 : delta >= 0;
  return (
    <Card className="p-5">
      <p className="text-[12.5px] font-medium text-muted">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-2">
        <p className="num text-[26px] font-semibold leading-none tracking-tight text-ink">{value}</p>
        {delta !== undefined && (
          <span className={cn("num inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11.5px] font-medium", good ? "bg-success/10 text-[#005fcc]" : "bg-danger/10 text-[#b84444]")}>
            {delta >= 0 ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
            {Math.abs(delta).toFixed(1)}%
          </span>
        )}
      </div>
      {sub && <p className="mt-2 text-[11.5px] text-muted">{sub}</p>}
      {spark && <Spark data={spark} good={good} />}
    </Card>
  );
}

function Spark({ data, good }: { data: number[]; good: boolean }) {
  const w = 120, h = 22;
  const min = Math.min(...data), max = Math.max(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / (max - min || 1)) * (h - 3) - 1.5}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 h-[22px] w-full" preserveAspectRatio="none" aria-hidden>
      <polyline points={pts} fill="none" stroke={good ? "#0077FC" : "#D65C5C"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export const statusTone: Record<ApptStatus, Tone> = {
  Completed: "success", Confirmed: "accent", Pending: "warning", "In progress": "accent", Cancelled: "neutral", "No-show": "danger",
};
export function StatusBadge({ status }: { status: ApptStatus }) {
  return <Badge tone={statusTone[status]}>{status}</Badge>;
}

export function ChartTooltip({ active, payload, label, money = true }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string; money?: boolean }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl px-3 py-2 text-[12px]">
      {label && <p className="mb-1 font-medium text-ink">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} className="num flex items-center gap-2 text-muted">
          <span className="size-1.5 rounded-full" style={{ background: p.color }} />
          {p.name}
          <span className="ml-auto pl-3 font-medium text-ink">{money ? `₼${p.value.toLocaleString("en-US")}` : p.value.toLocaleString("en-US")}</span>
        </p>
      ))}
    </div>
  );
}

export function Legend({ items }: { items: { label: string; color: string; dashed?: boolean }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {items.map((i) => (
        <span key={i.label} className="flex items-center gap-1.5 text-[12px] text-muted">
          <span className="h-0.5 w-3.5 rounded-full" style={{ background: i.dashed ? "transparent" : i.color, borderTop: i.dashed ? `2px dashed ${i.color}` : undefined }} />
          {i.label}
        </span>
      ))}
    </div>
  );
}
