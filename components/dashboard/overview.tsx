"use client";

import * as React from "react";
import Link from "next/link";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CalendarPlus, ChevronDown, Download, ArrowRight, Star } from "lucide-react";
import { Button, Card, CardHeader, Segmented, Popover, MenuItem, Avatar, Badge, Table, Th, Td, Tr } from "@/components/ui/primitives";
import { PageHeader, Stat, StatusBadge, ChartTooltip, Legend } from "@/components/shared/page";
import { useShell } from "@/components/layout/shell-context";
import { CHART, CLINIC_NAME, TODAY } from "@/lib/constants";
import { appointments, apptStats, doctors, fmtDate, endTime, patientById, doctorById, serviceById, patientGrowth, revenueByService, revenueDaily, revenueMonthly, revenueWeekly, transactions, patients, invoices, branches } from "@/data/mock-data";
import { azn } from "@/lib/utils";

const RANGES = ["Last 7 days", "Last 30 days", "This quarter", "Year to date"];

function RevenueOverview() {
  const [mode, setMode] = React.useState<"daily" | "weekly" | "monthly">("daily");
  const data = mode === "daily" ? revenueDaily : mode === "weekly" ? revenueWeekly : revenueMonthly;
  const total = data.reduce((s, d) => s + d.current, 0);
  const prev = data.reduce((s, d) => s + d.previous, 0);
  return (
    <Card className="col-span-12 xl:col-span-8">
      <CardHeader
        title="Revenue overview"
        sub={`${azn(total)} this period · ${(((total - prev) / prev) * 100).toFixed(1)}% vs previous`}
        right={<Segmented value={mode} onChange={setMode} options={[{ id: "daily", label: "Daily" }, { id: "weekly", label: "Weekly" }, { id: "monthly", label: "Monthly" }]} />}
      />
      <div className="px-5 pt-3"><Legend items={[{ label: "Current period", color: CHART.primary }, { label: "Previous period", color: CHART.grey, dashed: true }]} /></div>
      <div className="h-[280px] px-2 pb-3 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART.primary} stopOpacity={0.12} />
                <stop offset="100%" stopColor={CHART.primary} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={CHART.grid} vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "#9aa1a9", fontSize: 11.5 }} interval={mode === "daily" ? 4 : 0} />
            <YAxis tickLine={false} axisLine={false} width={48} tick={{ fill: "#9aa1a9", fontSize: 11.5 }} tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : v)} />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#d9dce1" }} />
            <Area type="monotone" dataKey="previous" name="Previous" stroke={CHART.grey} strokeWidth={1.5} strokeDasharray="4 4" fill="none" dot={false} />
            <Area type="monotone" dataKey="current" name="Current" stroke={CHART.primary} strokeWidth={2} fill="url(#revFill)" dot={false} activeDot={{ r: 4, strokeWidth: 2, stroke: "#fff" }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

function AppointmentStats() {
  const total = apptStats.reduce((s, a) => s + a.value, 0);
  return (
    <Card className="col-span-12 flex flex-col md:col-span-6 xl:col-span-4">
      <CardHeader title="Appointment statistics" sub="Current period" />
      <div className="flex flex-1 items-center gap-4 px-5 py-5">
        <div className="relative size-[150px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={apptStats} dataKey="value" innerRadius={50} outerRadius={70} paddingAngle={2} stroke="none" cornerRadius={3}>
                {apptStats.map((a) => <Cell key={a.name} fill={a.color} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="num text-[22px] font-semibold leading-none">{total}</span>
            <span className="mt-1 text-[11px] text-muted">Total</span>
          </div>
        </div>
        <ul className="flex-1 space-y-2.5">
          {apptStats.map((a) => (
            <li key={a.name} className="flex items-center gap-2 text-[12.5px]">
              <span className="size-2 rounded-sm" style={{ background: a.color }} />
              <span className="text-muted">{a.name}</span>
              <span className="num ml-auto font-medium">{a.value}</span>
              <span className="num w-9 text-right text-[11.5px] text-[#a3a9b0]">{((a.value / total) * 100).toFixed(0)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function RevenueByService() {
  return (
    <Card className="col-span-12 md:col-span-6 xl:col-span-6">
      <CardHeader title="Revenue by service" sub="Top 7 services this period" />
      <div className="h-[290px] px-2 pb-3 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={revenueByService} layout="vertical" margin={{ top: 4, right: 24, left: 0, bottom: 0 }} barSize={14}>
            <CartesianGrid stroke={CHART.grid} horizontal={false} />
            <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: "#9aa1a9", fontSize: 11.5 }} tickFormatter={(v) => `${v / 1000}k`} />
            <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} width={108} tick={{ fill: "#5c636b", fontSize: 12 }} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(0,0,0,.03)" }} />
            <Bar dataKey="value" name="Revenue" radius={[0, 4, 4, 0]}>
              {revenueByService.map((_, i) => <Cell key={i} fill={i === 0 ? CHART.primary : i < 3 ? CHART.soft : CHART.pale} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

function PatientGrowth() {
  return (
    <Card className="col-span-12 xl:col-span-6">
      <CardHeader title="Patient growth" sub="New vs returning patients" right={<Legend items={[{ label: "New", color: CHART.primary }, { label: "Returning", color: CHART.grey }]} />} />
      <div className="h-[290px] px-2 pb-3 pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={patientGrowth} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={CHART.grid} vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "#9aa1a9", fontSize: 11.5 }} />
            <YAxis tickLine={false} axisLine={false} width={36} tick={{ fill: "#9aa1a9", fontSize: 11.5 }} />
            <Tooltip content={<ChartTooltip money={false} />} cursor={{ stroke: "#d9dce1" }} />
            <Line type="monotone" dataKey="returning" name="Returning" stroke={CHART.grey} strokeWidth={2} dot={{ r: 3, fill: "#fff", strokeWidth: 1.5 }} activeDot={{ r: 4 }} />
            <Line type="monotone" dataKey="new" name="New" stroke={CHART.primary} strokeWidth={2} dot={{ r: 3, fill: "#fff", strokeWidth: 1.5 }} activeDot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

function TodaysAppointments() {
  const list = appointments.filter((a) => a.date === TODAY).slice(0, 7);
  return (
    <Card className="col-span-12 xl:col-span-7">
      <CardHeader title="Today's appointments" sub={`${appointments.filter((a) => a.date === TODAY).length} scheduled · ${fmtDate(TODAY, { weekday: "long", day: "numeric", month: "long" })}`} right={<Link href="/calendar" className="flex items-center gap-1 text-[12.5px] font-medium text-accent hover:underline">Open calendar <ArrowRight className="size-3.5" /></Link>} />
      <div className="mt-3">
        <Table>
          <thead><tr><Th>Time</Th><Th>Patient</Th><Th>Service</Th><Th>Doctor</Th><Th>Status</Th></tr></thead>
          <tbody>
            {list.map((a) => (
              <Tr key={a.id}>
                <Td className="num text-muted">{a.start}–{endTime(a.start, a.duration)}</Td>
                <Td><span className="flex items-center gap-2"><Avatar name={patientById(a.patientId).name} size={24} />{patientById(a.patientId).name}</span></Td>
                <Td className="text-muted">{serviceById(a.serviceId).name}</Td>
                <Td className="text-muted">{doctorById(a.doctorId).name}</Td>
                <Td><StatusBadge status={a.status} /></Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </div>
    </Card>
  );
}

function TopDoctors() {
  const top = [...doctors].sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  const max = top[0].revenue;
  return (
    <Card className="col-span-12 md:col-span-6 xl:col-span-5">
      <CardHeader title="Top-performing doctors" sub="By revenue this period" />
      <ul className="divide-y divide-line px-5 pb-2 pt-2">
        {top.map((d, i) => (
          <li key={d.id} className="flex items-center gap-3 py-3">
            <span className="num w-4 text-[12px] text-[#a3a9b0]">{i + 1}</span>
            <Avatar name={d.name} size={32} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[13px] font-medium">{d.name}</p>
                <p className="num text-[13px] font-medium">{azn(d.revenue)}</p>
              </div>
              <div className="mt-1.5 flex items-center gap-3">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/[0.05]"><div className="h-full rounded-full bg-accent" style={{ width: `${(d.revenue / max) * 100}%` }} /></div>
                <span className="flex items-center gap-0.5 text-[11.5px] text-muted"><Star className="size-3 fill-warning text-warning" />{d.rating}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function RecentPatients() {
  const list = [...patients].sort((a, b) => b.lastVisit.localeCompare(a.lastVisit)).slice(0, 5);
  return (
    <Card className="col-span-12 md:col-span-6 xl:col-span-4">
      <CardHeader title="Recent patients" right={<Link href="/patients" className="text-[12.5px] font-medium text-accent hover:underline">View all</Link>} />
      <ul className="px-3 pb-3 pt-2">
        {list.map((p) => (
          <li key={p.id}>
            <Link href={`/patients/${p.id}`} className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-[#fafbfc]">
              <Avatar name={p.name} size={32} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">{p.name}</p>
                <p className="truncate text-[12px] text-muted">{p.phone}</p>
              </div>
              <div className="text-right">
                <p className="num text-[12px] text-muted">{fmtDate(p.lastVisit)}</p>
                {p.status === "New" && <Badge tone="accent" dot={false} className="mt-0.5">New</Badge>}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function RecentTransactions() {
  const list = transactions.filter((t) => t.type === "Income").slice(0, 6);
  return (
    <Card className="col-span-12 md:col-span-6 xl:col-span-4">
      <CardHeader title="Recent transactions" right={<Link href="/transactions" className="text-[12.5px] font-medium text-accent hover:underline">View all</Link>} />
      <ul className="px-5 pb-3 pt-2">
        {list.map((t) => (
          <li key={t.id} className="flex items-center justify-between gap-3 border-b border-line py-2.5 last:border-b-0">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium">{t.party}</p>
              <p className="truncate text-[12px] text-muted">{t.description}</p>
            </div>
            <div className="text-right">
              <p className="num text-[13px] font-medium">+{azn(t.amount)}</p>
              <p className="num text-[11.5px] text-[#a3a9b0]">{fmtDate(t.date)}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function OutstandingPayments() {
  const list = invoices.filter((i) => i.status !== "Paid").slice(0, 5);
  const total = invoices.filter((i) => i.status !== "Paid").reduce((s, i) => s + i.amount, 0);
  return (
    <Card className="col-span-12 xl:col-span-4">
      <CardHeader title="Outstanding payments" sub={`${azn(total)} across ${invoices.filter((i) => i.status !== "Paid").length} invoices`} right={<Link href="/invoices" className="text-[12.5px] font-medium text-accent hover:underline">View all</Link>} />
      <ul className="px-5 pb-3 pt-2">
        {list.map((i) => (
          <li key={i.id} className="flex items-center justify-between gap-3 border-b border-line py-2.5 last:border-b-0">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium">{patientById(i.patientId).name}</p>
              <p className="num text-[12px] text-muted">{i.id} · due {fmtDate(i.due)}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <p className="num text-[13px] font-medium">{azn(i.amount)}</p>
              <Badge tone={i.status === "Overdue" ? "danger" : "warning"}>{i.status}</Badge>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function Overview() {
  const { setNewAppt, branch } = useShell();
  const [range, setRange] = React.useState(RANGES[1]);
  const branchName = branch === "all" ? CLINIC_NAME : `${CLINIC_NAME} · ${branches.find((b) => b.id === branch)!.name}`;
  return (
    <>
      <PageHeader
        title="Good morning, Dr. Mammadov"
        sub={`${branchName} · ${fmtDate(TODAY, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}`}
        actions={
          <>
            <Popover
              width={190}
              trigger={({ toggle }) => (
                <Button onClick={toggle}>{range}<ChevronDown className="size-3.5 text-muted" /></Button>
              )}
            >
              {(close) => RANGES.map((r) => <MenuItem key={r} active={r === range} onClick={() => { setRange(r); close(); }}>{r}</MenuItem>)}
            </Popover>
            <Button><Download className="size-3.5 text-muted" />Export</Button>
            <Button variant="primary" onClick={() => setNewAppt(true)}><CalendarPlus className="size-3.5" />New appointment</Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <Stat label="Total revenue" value={azn(48250)} delta={12.8} spark={[32, 36, 34, 40, 39, 44, 48]} />
        <Stat label="Total appointments" value="342" delta={8.2} spark={[28, 30, 29, 32, 31, 34, 34]} />
        <Stat label="Total patients" value="1,284" delta={14.5} spark={[10, 11, 11.6, 12, 12.2, 12.6, 12.8]} />
        <Stat label="New patients" value="86" delta={10.3} spark={[52, 61, 58, 72, 79, 86]} />
        <Stat label="Outstanding payments" value={azn(6420)} delta={-4.2} invert spark={[8, 7.6, 7.9, 7.1, 6.8, 6.4]} />
        <Stat label="Completion rate" value="94.8%" delta={2.4} spark={[91, 92, 92.5, 93, 94, 94.8]} />
      </div>

      <div className="mt-3 grid grid-cols-12 gap-3">
        <RevenueOverview />
        <AppointmentStats />
        <RevenueByService />
        <PatientGrowth />
        <TodaysAppointments />
        <TopDoctors />
        <RecentPatients />
        <RecentTransactions />
        <OutstandingPayments />
      </div>
    </>
  );
}
