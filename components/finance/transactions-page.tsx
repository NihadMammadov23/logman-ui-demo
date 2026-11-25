"use client";

import * as React from "react";
import { Download, Printer, RotateCcw } from "lucide-react";
import { Badge, Button, Card, DetailRow, Drawer, Pagination, SearchInput, Select, Table, Td, Th, Tr } from "@/components/ui/primitives";
import { PageHeader, Stat } from "@/components/shared/page";
import { usePaged } from "@/lib/use-paged";
import { azn } from "@/lib/utils";
import { fmtDate, transactions, type Transaction } from "@/data/mock-data";

const tone = (s: Transaction["status"]) => (s === "Completed" ? "success" : s === "Pending" ? "warning" : s === "Refunded" ? "neutral" : "danger") as "success" | "warning" | "neutral" | "danger";

export function TransactionsPage() {
  const [q, setQ] = React.useState("");
  const [type, setType] = React.useState("All types");
  const [method, setMethod] = React.useState("All methods");
  const [range, setRange] = React.useState("All time");
  const [open, setOpen] = React.useState<Transaction | null>(null);
  const rows = transactions.filter((t) => {
    if (q && !(t.id + t.description + t.party).toLowerCase().includes(q.toLowerCase())) return false;
    if (type !== "All types" && t.type !== type) return false;
    if (method !== "All methods" && t.method !== method) return false;
    if (range === "Last 7 days" && t.date < "2026-11-02") return false;
    if (range === "This month" && t.date < "2026-11-01") return false;
    return true;
  });
  const { slice, page, setPage, pages, total, perPage } = usePaged(rows, 12);
  const income = rows.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const out = rows.filter((t) => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);

  return (
    <>
      <PageHeader title="Transactions" sub="Every payment in and out of the clinic" actions={<Button><Download className="size-3.5 text-muted" />Export CSV</Button>} />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Money in" value={azn(income)} />
        <Stat label="Money out" value={azn(out)} />
        <Stat label="Net" value={azn(income - out)} />
        <Stat label="Transactions" value={String(rows.length)} />
      </div>
      <Card className="mt-4 overflow-hidden">
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <SearchInput value={q} onChange={setQ} placeholder="Search ID, description, patient or vendor…" className="lg:w-[360px]" />
          <div className="flex flex-wrap gap-2">
            <Select value={range} onChange={setRange} options={["All time", "This month", "Last 7 days"]} />
            <Select value={type} onChange={setType} options={["All types", "Income", "Expense"]} />
            <Select value={method} onChange={setMethod} options={["All methods", "Card", "Cash", "Bank transfer", "Insurance"]} />
          </div>
        </div>
        <Table>
          <thead><tr><Th>Transaction ID</Th><Th>Date</Th><Th>Description</Th><Th>Patient / vendor</Th><Th>Category</Th><Th>Method</Th><Th className="text-right">Amount</Th><Th>Status</Th></tr></thead>
          <tbody>
            {slice.map((t) => (
              <Tr key={t.id} onClick={() => setOpen(t)}>
                <Td className="num font-medium">{t.id}</Td>
                <Td className="num text-muted">{fmtDate(t.date, { day: "numeric", month: "short", year: "numeric" })}</Td>
                <Td className="max-w-[240px] truncate">{t.description}</Td>
                <Td className="text-muted">{t.party}</Td>
                <Td><Badge tone="neutral" dot={false}>{t.category}</Badge></Td>
                <Td className="text-muted">{t.method}</Td>
                <Td className={`num text-right font-medium ${t.amount > 0 ? "text-[#1f7049]" : ""}`}>{t.amount > 0 ? "+" : "−"}{azn(Math.abs(t.amount))}</Td>
                <Td><Badge tone={tone(t.status)}>{t.status}</Badge></Td>
              </Tr>
            ))}
            {slice.length === 0 && <tr><td colSpan={8} className="py-16 text-center text-muted">No transactions match.</td></tr>}
          </tbody>
        </Table>
        <Pagination page={page} pages={pages} total={total} perPage={perPage} onChange={setPage} />
      </Card>

      <Drawer open={!!open} onClose={() => setOpen(null)} title={open ? open.id : ""} sub={open ? fmtDate(open.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : ""} footer={<><Button><Printer className="size-3.5 text-muted" />Receipt</Button>{open?.type === "Income" && <Button variant="danger"><RotateCcw className="size-3.5" />Refund</Button>}</>}>
        {open && (
          <div>
            <div className="rounded-xl border border-line bg-[#fafbfc] p-5 text-center">
              <p className="text-[12px] text-muted">{open.type === "Income" ? "Amount received" : "Amount paid"}</p>
              <p className={`num mt-1 text-[30px] font-semibold tracking-tight ${open.amount > 0 ? "text-[#1f7049]" : ""}`}>{open.amount > 0 ? "+" : "−"}{azn(Math.abs(open.amount), { decimals: 2 })}</p>
              <div className="mt-2"><Badge tone={tone(open.status)}>{open.status}</Badge></div>
            </div>
            <div className="mt-5">
              <DetailRow label="Description">{open.description}</DetailRow>
              <DetailRow label={open.type === "Income" ? "Patient" : "Vendor"}>{open.party}</DetailRow>
              <DetailRow label="Category">{open.category}</DetailRow>
              <DetailRow label="Payment method">{open.method}</DetailRow>
              <DetailRow label="Type">{open.type}</DetailRow>
              <DetailRow label="Branch">Nizami Flagship</DetailRow>
              <DetailRow label="Recorded by">Gunel Baghirova</DetailRow>
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}
