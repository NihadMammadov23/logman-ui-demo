"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Plus } from "lucide-react";
import { Badge, Button, Card, CardHeader, Field, Input, Modal, Select, Table, Td, Th, Tr } from "@/components/ui/primitives";
import { PageHeader, Stat, ChartTooltip } from "@/components/shared/page";
import { CHART } from "@/lib/constants";
import { azn } from "@/lib/utils";
import { expenseCategories, expenseTrend, expenses, fmtDate } from "@/data/mock-data";

export function ExpensesPage() {
  const [open, setOpen] = React.useState(false);
  const total = expenseCategories.reduce((s, c) => s + c.amount, 0);
  return (
    <>
      <PageHeader title="Expenses" sub="Track and categorise every cost" actions={<Button variant="primary" onClick={() => setOpen(true)}><Plus className="size-3.5" />Add expense</Button>} />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Total expenses (YTD)" value={azn(318400)} delta={6.1} invert />
        <Stat label="This month" value={azn(total)} delta={5.4} invert spark={[26, 27, 28, 30, 31, 33]} />
        <Stat label="Largest category" value="Salaries" sub={`${azn(21400)} · 65% of spend`} />
        <Stat label="Budget used" value="82%" sub="of ₼40,000 monthly budget" />
      </div>

      <div className="mt-3 grid grid-cols-12 gap-3">
        <Card className="col-span-12 xl:col-span-7">
          <CardHeader title="Expense trend" sub="Last 6 months" />
          <div className="h-[260px] px-2 pb-3 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={expenseTrend} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                <defs><linearGradient id="expFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={CHART.primary} stopOpacity={0.12} /><stop offset="100%" stopColor={CHART.primary} stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid stroke={CHART.grid} vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "#9aa1a9", fontSize: 11.5 }} />
                <YAxis tickLine={false} axisLine={false} width={44} tick={{ fill: "#9aa1a9", fontSize: 11.5 }} tickFormatter={(v) => `${v / 1000}k`} domain={[20000, "auto"]} />
                <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#d9dce1" }} />
                <Area type="monotone" dataKey="total" name="Expenses" stroke={CHART.primary} strokeWidth={2} fill="url(#expFill)" dot={{ r: 3, fill: "#fff", strokeWidth: 1.5 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="col-span-12 xl:col-span-5">
          <CardHeader title="By category" sub="This month" />
          <div className="flex items-center gap-4 px-5 py-4">
            <div className="size-[140px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart><Pie data={expenseCategories} dataKey="amount" innerRadius={46} outerRadius={66} paddingAngle={2} stroke="none" cornerRadius={3}>{expenseCategories.map((c) => <Cell key={c.name} fill={c.color} />)}</Pie></PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="flex-1 space-y-2">
              {expenseCategories.map((c) => (
                <li key={c.name} className="flex items-center gap-2 text-[12.5px]"><span className="size-2 rounded-sm" style={{ background: c.color }} /><span className="text-muted">{c.name}</span><span className="num ml-auto font-medium">{azn(c.amount)}</span></li>
              ))}
            </ul>
          </div>
        </Card>
        <Card className="col-span-12 overflow-hidden">
          <CardHeader title="Recent expenses" />
          <Table className="mt-2">
            <thead><tr><Th>ID</Th><Th>Date</Th><Th>Description</Th><Th>Vendor</Th><Th>Category</Th><Th className="text-right">Amount</Th><Th>Status</Th></tr></thead>
            <tbody>
              {expenses.map((e) => (
                <Tr key={e.id}>
                  <Td className="num font-medium">{e.id}</Td>
                  <Td className="num text-muted">{fmtDate(e.date)}</Td>
                  <Td>{e.description}</Td>
                  <Td className="text-muted">{e.party}</Td>
                  <Td><Badge tone="neutral" dot={false}>{e.category}</Badge></Td>
                  <Td className="num text-right font-medium">{azn(Math.abs(e.amount))}</Td>
                  <Td><Badge tone="success">Paid</Badge></Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </Card>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add expense" sub="Record a new clinic expense." footer={<><Button onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => setOpen(false)}>Save expense</Button></>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><Field label="Description"><Input placeholder="e.g. Sterilisation consumables" /></Field></div>
          <Field label="Category"><Select value="Medical supplies" onChange={() => {}} options={expenseCategories.map((c) => c.name)} className="w-full" /></Field>
          <Field label="Amount (AZN)"><Input type="number" placeholder="0.00" /></Field>
          <Field label="Vendor"><Input placeholder="Vendor name" /></Field>
          <Field label="Date"><Input type="date" defaultValue="2026-11-09" /></Field>
          <Field label="Payment method"><Select value="Bank transfer" onChange={() => {}} options={["Bank transfer", "Card", "Cash"]} className="w-full" /></Field>
          <Field label="Branch"><Select value="Nizami Flagship" onChange={() => {}} options={["Nizami Flagship", "Port Baku", "Yasamal Dental"]} className="w-full" /></Field>
        </div>
      </Modal>
    </>
  );
}
