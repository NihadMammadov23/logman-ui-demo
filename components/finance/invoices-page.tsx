"use client";

import * as React from "react";
import { Download, Mail, Plus, Printer } from "lucide-react";
import { Avatar, Badge, Button, Card, Drawer, Pagination, SearchInput, Table, Tabs, Td, Th, Tr } from "@/components/ui/primitives";
import { PageHeader, Stat } from "@/components/shared/page";
import { LogoMark } from "@/components/shared/logo";
import { usePaged } from "@/lib/use-paged";
import { azn } from "@/lib/utils";
import { fmtDate, invoices, patientById, type Invoice } from "@/data/mock-data";

type Tab = "All" | Invoice["status"];
const tone = (s: Invoice["status"]) => (s === "Paid" ? "success" : s === "Overdue" ? "danger" : "warning") as "success" | "danger" | "warning";

export function InvoicePreview({ inv }: { inv: Invoice }) {
  const p = patientById(inv.patientId);
  const sub = inv.items.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <div className="rounded-xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(23,25,28,.04)]">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5"><LogoMark size={30} /><span className="text-[14px] font-semibold tracking-[0.14em]">LOGMAN</span></div>
        <div className="text-right"><p className="text-[11px] uppercase tracking-wide text-muted">Invoice</p><p className="num text-[15px] font-semibold">{inv.id}</p></div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 text-[12.5px]">
        <div><p className="text-[11px] uppercase tracking-wide text-muted">From</p><p className="mt-1 font-medium">Aurelia Medical & Aesthetic Clinic</p><p className="text-muted">28 Nizami Street, Sabail<br />Baku, Azerbaijan<br />+994 12 498 20 20</p></div>
        <div className="text-right"><p className="text-[11px] uppercase tracking-wide text-muted">Billed to</p><p className="mt-1 font-medium">{p.name}</p><p className="text-muted">{p.phone}<br />{p.email}</p></div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 rounded-lg bg-[#fafbfc] p-3 text-[12.5px]">
        <div><p className="text-muted">Issued</p><p className="num font-medium">{fmtDate(inv.issued, { day: "numeric", month: "short", year: "numeric" })}</p></div>
        <div><p className="text-muted">Due</p><p className="num font-medium">{fmtDate(inv.due, { day: "numeric", month: "short", year: "numeric" })}</p></div>
        <div className="text-right"><p className="text-muted">Status</p><Badge tone={tone(inv.status)}>{inv.status}</Badge></div>
      </div>
      <table className="mt-5 w-full text-[12.5px]">
        <thead><tr className="border-b border-line text-left text-[11px] uppercase tracking-wide text-muted"><th className="pb-2 font-medium">Service</th><th className="pb-2 text-right font-medium">Qty</th><th className="pb-2 text-right font-medium">Price</th><th className="pb-2 text-right font-medium">Total</th></tr></thead>
        <tbody>{inv.items.map((i) => <tr key={i.name} className="border-b border-line"><td className="py-2.5">{i.name}</td><td className="num py-2.5 text-right text-muted">{i.qty}</td><td className="num py-2.5 text-right text-muted">{azn(i.price, { decimals: 2 })}</td><td className="num py-2.5 text-right font-medium">{azn(i.price * i.qty, { decimals: 2 })}</td></tr>)}</tbody>
      </table>
      <div className="ml-auto mt-4 w-56 space-y-1.5 text-[12.5px]">
        <div className="flex justify-between text-muted"><span>Subtotal</span><span className="num">{azn(sub, { decimals: 2 })}</span></div>
        <div className="flex justify-between text-muted"><span>VAT (0%)</span><span className="num">{azn(0, { decimals: 2 })}</span></div>
        <div className="flex justify-between border-t border-line pt-2 text-[14px] font-semibold"><span>Total</span><span className="num">{azn(sub, { decimals: 2 })}</span></div>
      </div>
      <p className="mt-6 border-t border-line pt-3 text-[11.5px] text-muted">Thank you for choosing Aurelia. Payment is accepted by card, cash or bank transfer. IBAN AZ21 NABZ 0000 0000 0000 0000.</p>
    </div>
  );
}

export function InvoicesPage() {
  const [q, setQ] = React.useState("");
  const [tab, setTab] = React.useState<Tab>("All");
  const [open, setOpen] = React.useState<Invoice | null>(null);
  const base = invoices.filter((i) => !q || (i.id + patientById(i.patientId).name).toLowerCase().includes(q.toLowerCase()));
  const rows = tab === "All" ? base : base.filter((i) => i.status === tab);
  const { slice, page, setPage, pages, total, perPage } = usePaged(rows, 10);
  const sum = (s: Invoice["status"]) => invoices.filter((i) => i.status === s).reduce((a, i) => a + i.amount, 0);
  return (
    <>
      <PageHeader title="Invoices" sub="Create, send and reconcile patient invoices" actions={<><Button><Download className="size-3.5 text-muted" />Export</Button><Button variant="primary"><Plus className="size-3.5" />Create invoice</Button></>} />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Total invoiced" value={azn(invoices.reduce((s, i) => s + i.amount, 0))} />
        <Stat label="Paid" value={azn(sum("Paid"))} />
        <Stat label="Pending" value={azn(sum("Pending"))} />
        <Stat label="Overdue" value={azn(sum("Overdue"))} />
      </div>
      <Card className="mt-4 overflow-hidden">
        <div className="p-4 pb-0"><SearchInput value={q} onChange={setQ} placeholder="Search invoice number or patient…" className="lg:w-[340px]" /></div>
        <Tabs className="mt-2 px-2" value={tab} onChange={(t) => { setTab(t); setPage(1); }} tabs={[
          { id: "All", label: "All invoices", count: base.length },
          { id: "Paid", label: "Paid", count: base.filter((i) => i.status === "Paid").length },
          { id: "Pending", label: "Pending", count: base.filter((i) => i.status === "Pending").length },
          { id: "Overdue", label: "Overdue", count: base.filter((i) => i.status === "Overdue").length },
        ]} />
        <Table>
          <thead><tr><Th>Invoice</Th><Th>Patient</Th><Th>Issue date</Th><Th>Due date</Th><Th className="text-right">Amount</Th><Th>Status</Th></tr></thead>
          <tbody>
            {slice.map((i) => (
              <Tr key={i.id} onClick={() => setOpen(i)}>
                <Td className="num font-medium">{i.id}</Td>
                <Td><span className="flex items-center gap-2"><Avatar name={patientById(i.patientId).name} size={24} />{patientById(i.patientId).name}</span></Td>
                <Td className="num text-muted">{fmtDate(i.issued, { day: "numeric", month: "short", year: "numeric" })}</Td>
                <Td className="num text-muted">{fmtDate(i.due, { day: "numeric", month: "short", year: "numeric" })}</Td>
                <Td className="num text-right font-medium">{azn(i.amount)}</Td>
                <Td><Badge tone={tone(i.status)}>{i.status}</Badge></Td>
              </Tr>
            ))}
          </tbody>
        </Table>
        <Pagination page={page} pages={pages} total={total} perPage={perPage} onChange={setPage} />
      </Card>
      <Drawer open={!!open} onClose={() => setOpen(null)} width={560} title={open ? `Invoice ${open.id}` : ""} sub="Preview" footer={<><Button><Printer className="size-3.5 text-muted" />Print</Button><Button><Mail className="size-3.5 text-muted" />Send to patient</Button><Button variant="primary">Mark as paid</Button></>}>
        {open && <InvoicePreview inv={open} />}
      </Drawer>
    </>
  );
}
