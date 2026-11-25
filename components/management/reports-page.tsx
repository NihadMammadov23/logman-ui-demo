"use client";

import * as React from "react";
import { Area, AreaChart, Bar, BarChart, Cell, Line, LineChart, ResponsiveContainer } from "recharts";
import { Download, ArrowUpRight } from "lucide-react";
import { Button, Card, Tabs } from "@/components/ui/primitives";
import { PageHeader } from "@/components/shared/page";
import { CHART } from "@/lib/constants";
import { financeMonthly, patientGrowth, revenueByDoctor, revenueByService, apptStats } from "@/data/mock-data";

type Cat = "All" | "Financial" | "Appointments" | "Patients" | "Staff performance" | "Service performance";
type Kind = "area" | "bar" | "line" | "hbar";
type Report = { title: string; desc: string; cat: Exclude<Cat, "All">; kind: Kind; data: Record<string, number | string>[]; key: string; updated: string; metric: string };

const reports: Report[] = [
  { title: "Profit & loss statement", desc: "Revenue, costs and net margin by month.", cat: "Financial", kind: "area", data: financeMonthly, key: "net", updated: "Today", metric: "₼15,360 net" },
  { title: "Revenue by branch", desc: "Monthly revenue split across all locations.", cat: "Financial", kind: "bar", data: financeMonthly, key: "revenue", updated: "Today", metric: "₼48,250" },
  { title: "Accounts receivable aging", desc: "Open invoices grouped by days outstanding.", cat: "Financial", kind: "bar", data: [{ k: "0–7", v: 2100 }, { k: "8–14", v: 1620 }, { k: "15–30", v: 1480 }, { k: "30+", v: 1220 }], key: "v", updated: "Yesterday", metric: "₼6,420 open" },
  { title: "Appointment outcomes", desc: "Completed, cancelled and no-show breakdown.", cat: "Appointments", kind: "hbar", data: apptStats.map((a) => ({ k: a.name, v: a.value })), key: "v", updated: "Today", metric: "94.8% completed" },
  { title: "Booking lead time", desc: "How far ahead patients schedule visits.", cat: "Appointments", kind: "line", data: [3, 4, 4, 5, 6, 5, 7].map((v, i) => ({ k: String(i), v })), key: "v", updated: "2 days ago", metric: "5.2 days avg." },
  { title: "Patient acquisition", desc: "New vs returning patients per month.", cat: "Patients", kind: "bar", data: patientGrowth, key: "new", updated: "Today", metric: "+86 new" },
  { title: "Patient retention", desc: "Share of patients returning within 90 days.", cat: "Patients", kind: "line", data: [61, 63, 64, 66, 68, 71].map((v, i) => ({ k: String(i), v })), key: "v", updated: "Yesterday", metric: "71% retained" },
  { title: "Doctor performance", desc: "Revenue, utilisation and ratings per doctor.", cat: "Staff performance", kind: "hbar", data: revenueByDoctor.map((d) => ({ k: d.name, v: d.value })), key: "v", updated: "Today", metric: "6 doctors" },
  { title: "Utilisation by room", desc: "Treatment room occupancy across the week.", cat: "Staff performance", kind: "bar", data: [62, 74, 81, 77, 69, 58].map((v, i) => ({ k: String(i), v })), key: "v", updated: "Yesterday", metric: "74% avg." },
  { title: "Top services", desc: "Highest-earning services this period.", cat: "Service performance", kind: "hbar", data: revenueByService.slice(0, 5).map((s) => ({ k: s.name, v: s.value })), key: "v", updated: "Today", metric: "₼14,200 top" },
  { title: "Service growth", desc: "Booking volume trend for aesthetic treatments.", cat: "Service performance", kind: "area", data: [40, 44, 43, 52, 58, 64].map((v, i) => ({ k: String(i), v })), key: "v", updated: "3 days ago", metric: "+18% QoQ" },
];

function Mini({ r }: { r: Report }) {
  const c = CHART.primary;
  return (
    <ResponsiveContainer width="100%" height="100%">
      {r.kind === "area" ? (
        <AreaChart data={r.data} margin={{ top: 4, right: 2, left: 2, bottom: 2 }}><Area type="monotone" dataKey={r.key} stroke={c} strokeWidth={1.8} fill={c} fillOpacity={0.1} /></AreaChart>
      ) : r.kind === "line" ? (
        <LineChart data={r.data} margin={{ top: 6, right: 4, left: 4, bottom: 4 }}><Line type="monotone" dataKey={r.key} stroke={c} strokeWidth={1.8} dot={false} /></LineChart>
      ) : r.kind === "hbar" ? (
        <BarChart data={r.data} layout="vertical" barSize={7} margin={{ top: 2, right: 4, left: 4, bottom: 2 }}><Bar dataKey={r.key} radius={[0, 3, 3, 0]}>{r.data.map((_, i) => <Cell key={i} fill={i === 0 ? c : CHART.soft} />)}</Bar></BarChart>
      ) : (
        <BarChart data={r.data} barSize={14} margin={{ top: 4, right: 4, left: 4, bottom: 2 }}><Bar dataKey={r.key} radius={[3, 3, 0, 0]}>{r.data.map((_, i) => <Cell key={i} fill={i === r.data.length - 1 ? c : CHART.soft} />)}</Bar></BarChart>
      )}
    </ResponsiveContainer>
  );
}

export function ReportsPage() {
  const [cat, setCat] = React.useState<Cat>("All");
  const cats: Cat[] = ["All", "Financial", "Appointments", "Patients", "Staff performance", "Service performance"];
  const rows = cat === "All" ? reports : reports.filter((r) => r.cat === cat);
  return (
    <>
      <PageHeader title="Reports" sub="Ready-made analytics across every part of the clinic" actions={<Button variant="primary">Schedule report</Button>} />
      <Tabs value={cat} onChange={setCat} tabs={cats.map((c) => ({ id: c, label: c === "Financial" ? "Financial reports" : c === "Appointments" ? "Appointment reports" : c === "Patients" ? "Patient reports" : c }))} />
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {rows.map((r) => (
          <Card key={r.title} className="group flex flex-col p-5 transition-shadow hover:shadow-[0_6px_20px_-8px_rgba(23,25,28,.15)]">
            <div className="flex items-start justify-between gap-2">
              <div><h3 className="text-[14px] font-semibold tracking-tight">{r.title}</h3><p className="mt-0.5 text-[12.5px] text-muted">{r.desc}</p></div>
              <ArrowUpRight className="size-4 text-[#b4bac1] transition-colors group-hover:text-accent" />
            </div>
            <div className="mt-4 h-[84px] rounded-lg bg-[#fafbfc] px-2 py-1.5"><Mini r={r} /></div>
            <div className="mt-4 flex items-center justify-between text-[12px]">
              <span className="num font-medium text-ink">{r.metric}</span>
              <span className="text-muted">Updated {r.updated.toLowerCase()}</span>
            </div>
            <div className="mt-3 flex gap-2 border-t border-line pt-3">
              <Button size="sm" className="flex-1">View report</Button>
              <Button size="sm" variant="ghost" aria-label="Download" className="!px-2"><Download className="size-3.5" /></Button>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
