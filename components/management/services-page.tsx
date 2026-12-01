"use client";

import * as React from "react";
import { Pencil, Plus } from "lucide-react";
import { Avatar, Badge, Button, Card, Field, Input, Modal, Pagination, SearchInput, Select, Table, Tabs, Td, Th, Toggle, Tr } from "@/components/ui/primitives";
import { PageHeader } from "@/components/shared/page";
import { usePaged } from "@/lib/use-paged";
import { azn } from "@/lib/utils";
import { doctorById, doctors, services, type Service } from "@/data/mock-data";

type Tab = "All" | Service["category"];

export function ServicesPage() {
  const [q, setQ] = React.useState("");
  const [tab, setTab] = React.useState<Tab>("All");
  const [edit, setEdit] = React.useState<Service | "new" | null>(null);
  const [active, setActive] = React.useState(true);
  const base = services.filter((s) => !q || (s.name + s.description).toLowerCase().includes(q.toLowerCase()));
  const rows = tab === "All" ? base : base.filter((s) => s.category === tab);
  const { slice, page, setPage, pages, total, perPage } = usePaged(rows, 10);
  const cats: Tab[] = ["All", "Dental", "Dermatology", "Aesthetic", "Laser", "Diagnostics"];
  const svc = edit && edit !== "new" ? edit : null;
  return (
    <>
      <PageHeader title="Services & treatments" sub="Your service catalog, pricing and assigned doctors" actions={<Button variant="primary" onClick={() => { setEdit("new"); setActive(true); }}><Plus className="size-3.5" />Add service</Button>} />
      <Card className="overflow-hidden">
        <div className="p-4 pb-0"><SearchInput value={q} onChange={setQ} placeholder="Search services…" className="lg:w-[340px]" /></div>
        <Tabs className="mt-2 px-2" value={tab} onChange={(t) => { setTab(t); setPage(1); }} tabs={cats.map((c) => ({ id: c, label: c, count: c === "All" ? base.length : base.filter((s) => s.category === c).length }))} />
        <Table>
          <thead><tr><Th>Service</Th><Th>Category</Th><Th>Duration</Th><Th className="text-right">Price</Th><Th>Assigned doctor</Th><Th>Status</Th><Th className="w-10" /></tr></thead>
          <tbody>
            {slice.map((s) => (
              <Tr key={s.id} onClick={() => { setEdit(s); setActive(s.status === "Active"); }}>
                <Td className="max-w-[360px]"><span className="block font-medium">{s.name}</span><span className="block truncate text-[12px] text-muted">{s.description}</span></Td>
                <Td><Badge tone="neutral" dot={false}>{s.category}</Badge></Td>
                <Td className="num text-muted">{s.duration} min</Td>
                <Td className="num text-right font-medium">{azn(s.price)}</Td>
                <Td><span className="flex items-center gap-2"><Avatar name={doctorById(s.doctorId).name} size={24} /><span className="text-muted">{doctorById(s.doctorId).name}</span></span></Td>
                <Td><Badge tone={s.status === "Active" ? "success" : "neutral"}>{s.status}</Badge></Td>
                <Td><Pencil className="size-3.5 text-muted" /></Td>
              </Tr>
            ))}
          </tbody>
        </Table>
        <Pagination page={page} pages={pages} total={total} perPage={perPage} onChange={setPage} />
      </Card>

      <Modal open={!!edit} onClose={() => setEdit(null)} title={svc ? "Edit service" : "Add service"} sub={svc ? svc.name : "Create a new treatment in your catalog."} footer={<><Button onClick={() => setEdit(null)}>Cancel</Button><Button variant="primary" onClick={() => setEdit(null)}>{svc ? "Save changes" : "Create service"}</Button></>}>
        <div className="grid gap-4 sm:grid-cols-2" key={svc?.id ?? "new"}>
          <div className="sm:col-span-2"><Field label="Service name"><Input defaultValue={svc?.name} placeholder="e.g. Chemical peel" /></Field></div>
          <Field label="Category"><Select value={svc?.category ?? "Aesthetic"} onChange={() => {}} options={cats.slice(1)} className="w-full" /></Field>
          <Field label="Assigned doctor"><Select value={svc ? doctorById(svc.doctorId).name : doctors[0].name} onChange={() => {}} options={doctors.map((d) => d.name)} className="w-full" /></Field>
          <Field label="Duration (minutes)"><Input type="number" defaultValue={svc?.duration ?? 30} /></Field>
          <Field label="Price (AZN)"><Input type="number" defaultValue={svc?.price ?? ""} placeholder="0" /></Field>
          <div className="sm:col-span-2"><Field label="Description"><textarea rows={3} defaultValue={svc?.description} className="w-full resize-none rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-[13px] focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/10" /></Field></div>
          <div className="flex items-center justify-between rounded-lg border border-line bg-white/40 px-3.5 py-3 sm:col-span-2">
            <div><p className="text-[13px] font-medium">Available for booking</p><p className="text-[12px] text-muted">Inactive services are hidden from the booking flow.</p></div>
            <Toggle checked={active} onChange={setActive} />
          </div>
        </div>
      </Modal>
    </>
  );
}
