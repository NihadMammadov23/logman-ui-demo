"use client";

import * as React from "react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from "recharts";
import { Download } from "lucide-react";
import { Badge, Button, Card, CardHeader, Segmented, Table, Td, Th, Tr } from "@/components/ui/primitives";
import { PageHeader, Stat, ChartTooltip, Legend } from "@/components/shared/page";
import { CHART } from "@/lib/constants";
import { azn } from "@/lib/utils";
import { cashFlow, financeMonthly, fmtDate, invoices, patientById, paymentMethods, revenueByDoctor, revenueByService, transactions } from "@/data/mock-data";

const axis = { fill: "#9aa1a9", fontSize: 11.5 };

export function FinanceOverview() {
  const [range, setRange] = React.useState<"month" | "quarter" | "year">("month");
  const unpaid = invoices.filter((i) => i.status !== "Paid");
  const totalService = revenueByService.reduce((s, x) => s + x.value, 0);
  return (
    <>
      <PageHeader
        title="Financial overview"
        sub="Revenue, expenses and cash position across all branches"
        actions={
          <>
            <Segmented value={range} onChange={setRange} options={[{ id: "month", label: "This month" }, { id: "quarter", label: "Quarter" }, { id: "year", label: "Year" }]} />
            <Button><Download className="size-3.5 text-muted" />Export</Button>
          </>
        }
      />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Total revenue" value={azn(48250)} delta={12.8} spark={[38, 41, 40, 45, 47, 48]} />
        <Stat label="Total expenses" value={azn(32890)} delta={5.4} invert spark={[26, 27, 28, 30, 31, 33]} />
        <Stat label="Net income" value={azn(15360)} delta={21.6} spark={[12, 14, 12, 15, 16, 15]} sub="31.8% margin" />
        <Stat label="Outstanding payments" value={azn(unpaid.reduce((s, i) => s + i.amount, 0))} delta={-4.2} invert sub={`${unpaid.length} open invoices`} />
      </div>

      <div className="mt-3 grid grid-cols-12 gap-3">
        <Card className="col-span-12 xl:col-span-7">
          <CardHeader title="Revenue vs expenses" sub="Last 6 months" right={<Legend items={[{ label: "Revenue", color: CHART.primary }, { label: "Expenses", color: CHART.grey }]} />} />
          <div className="h-[290px] px-2 pb-3 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={financeMonthly} margin={{ top: 8, right: 16, left: 0, bottom: 0 }} barGap={4} barSize={20}>
                <CartesianGrid stroke={CHART.grid} vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={axis} />
                <YAxis tickLine={false} axisLine={false} width={44} tick={axis} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(0,0,0,.03)" }} />
                <Bar dataKey="revenue" name="Revenue" fill={CHART.primary} radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill={CHART.grey} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="col-span-12 xl:col-span-5">
          <CardHeader title="Monthly cash flow" sub="Inflow vs outflow" />
          <div className="h-[290px] px-2 pb-3 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashFlow} margin={{ top: 8, right: 16, left: 0, bottom: 0 }} stackOffset="sign" barSize={22}>
                <CartesianGrid stroke={CHART.grid} vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={axis} />
                <YAxis tickLine={false} axisLine={false} width={44} tick={axis} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(0,0,0,.03)" }} />
                <ReferenceLine y={0} stroke="#d9dce1" />
                <Bar dataKey="inflow" name="Inflow" stackId="a" fill={CHART.primary} radius={[4, 4, 0, 0]} />
                <Bar dataKey="outflow" name="Outflow" stackId="a" fill={CHART.pale} radius={[0, 0, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="col-span-12 md:col-span-6 xl:col-span-4">
          <CardHeader title="Revenue by service" sub="Share of total" />
          <ul className="space-y-3 px-5 pb-5 pt-4">
            {revenueByService.slice(0, 6).map((s, i) => (
              <li key={s.name}>
                <div className="mb-1 flex items-center justify-between text-[12.5px]"><span>{s.name}</span><span className="num font-medium">{azn(s.value)}</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.05]"><div className="h-full rounded-full" style={{ width: `${(s.value / revenueByService[0].value) * 100}%`, background: i === 0 ? CHART.primary : i < 3 ? CHART.soft : CHART.pale }} /></div>
                <p className="num mt-0.5 text-right text-[11px] text-[#a3a9b0]">{((s.value / totalService) * 100).toFixed(1)}%</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="col-span-12 md:col-span-6 xl:col-span-4">
          <CardHeader title="Revenue by doctor" sub="This month" />
          <div className="h-[300px] px-2 pb-3 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByDoctor} layout="vertical" margin={{ top: 8, right: 24, left: 0, bottom: 0 }} barSize={14}>
                <CartesianGrid stroke={CHART.grid} horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} tick={axis} tickFormatter={(v) => `${v / 1000}k`} />
                <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} width={104} tick={{ fill: "#5c636b", fontSize: 12 }} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(0,0,0,.03)" }} />
                <Bar dataKey="value" name="Revenue" radius={[0, 4, 4, 0]}>
                  {revenueByDoctor.map((_, i) => <Cell key={i} fill={i === 0 ? CHART.primary : CHART.soft} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="col-span-12 xl:col-span-4">
          <CardHeader title="Payment methods" sub="Share of transactions" />
          <div className="flex flex-col items-center gap-4 px-5 py-5 sm:flex-row xl:flex-col">
            <div className="relative size-[170px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={paymentMethods} dataKey="value" innerRadius={56} outerRadius={80} paddingAngle={2} stroke="none" cornerRadius={3}>
                    {paymentMethods.map((m) => <Cell key={m.name} fill={m.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="num text-[20px] font-semibold">58%</span><span className="text-[11px] text-muted">Card</span></div>
            </div>
            <ul className="w-full flex-1 space-y-2.5">
              {paymentMethods.map((m) => (
                <li key={m.name} className="flex items-center gap-2 text-[12.5px]"><span className="size-2 rounded-sm" style={{ background: m.color }} /><span className="text-muted">{m.name}</span><span className="num ml-auto font-medium">{m.value}%</span></li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className="col-span-12 xl:col-span-7">
          <CardHeader title="Recent transactions" right={<Link href="/transactions" className="text-[12.5px] font-medium text-accent hover:underline">View all</Link>} />
          <Table className="mt-2">
            <thead><tr><Th>Date</Th><Th>Description</Th><Th>Party</Th><Th className="text-right">Amount</Th></tr></thead>
            <tbody>
              {transactions.slice(0, 6).map((t) => (
                <Tr key={t.id}>
                  <Td className="num text-muted">{fmtDate(t.date)}</Td>
                  <Td>{t.description}</Td>
                  <Td className="text-muted">{t.party}</Td>
                  <Td className={`num text-right font-medium ${t.amount < 0 ? "" : "text-[#1f7049]"}`}>{t.amount < 0 ? "−" : "+"}{azn(Math.abs(t.amount))}</Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </Card>

        <Card className="col-span-12 xl:col-span-5">
          <CardHeader title="Outstanding invoices" right={<Link href="/invoices" className="text-[12.5px] font-medium text-accent hover:underline">View all</Link>} />
          <ul className="px-5 pb-3 pt-2">
            {invoices.filter((i) => i.status !== "Paid").slice(0, 5).map((i) => (
              <li key={i.id} className="flex items-center justify-between gap-3 border-b border-line py-2.5 last:border-b-0">
                <div><p className="text-[13px] font-medium">{patientById(i.patientId).name}</p><p className="num text-[12px] text-muted">{i.id} · due {fmtDate(i.due)}</p></div>
                <div className="flex flex-col items-end gap-1"><span className="num text-[13px] font-medium">{azn(i.amount)}</span><Badge tone={i.status === "Overdue" ? "danger" : "warning"}>{i.status}</Badge></div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
