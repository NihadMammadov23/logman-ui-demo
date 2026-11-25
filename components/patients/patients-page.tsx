"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Download, UserPlus } from "lucide-react";
import { Avatar, Badge, Button, Card, Pagination, SearchInput, Select, Table, Td, Th, Tr } from "@/components/ui/primitives";
import { PageHeader, Stat } from "@/components/shared/page";
import { useShell } from "@/components/layout/shell-context";
import { usePaged } from "@/lib/use-paged";
import { azn } from "@/lib/utils";
import { patients, doctorById, doctors, fmtDate } from "@/data/mock-data";

export function PatientsPage() {
  const { setNewPatient } = useShell();
  const router = useRouter();
  const [q, setQ] = React.useState("");
  const [status, setStatus] = React.useState("All statuses");
  const [doctor, setDoctor] = React.useState("All doctors");
  const rows = patients.filter((p) => {
    if (q && !(p.name + p.phone + p.email).toLowerCase().includes(q.toLowerCase())) return false;
    if (status !== "All statuses" && p.status !== status) return false;
    if (doctor !== "All doctors" && doctorById(p.doctorId).name !== doctor) return false;
    return true;
  });
  const { slice, page, setPage, pages, total, perPage } = usePaged(rows, 10);

  return (
    <>
      <PageHeader
        title="Patients"
        sub="Your complete patient directory"
        actions={
          <>
            <Button><Download className="size-3.5 text-muted" />Export</Button>
            <Button variant="primary" onClick={() => setNewPatient(true)}><UserPlus className="size-3.5" />Add patient</Button>
          </>
        }
      />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Total patients" value="1,284" delta={14.5} spark={[10, 11, 11.6, 12, 12.2, 12.6, 12.8]} />
        <Stat label="New this month" value="86" delta={10.3} />
        <Stat label="Returning" value="1,198" delta={4.7} sub="93.3% of all patients" />
        <Stat label="Outstanding balance" value={azn(patients.reduce((s, p) => s + p.balance, 0))} delta={-4.2} invert sub={`${patients.filter((p) => p.balance > 0).length} patients`} />
      </div>
      <Card className="mt-4 overflow-hidden">
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <SearchInput value={q} onChange={setQ} placeholder="Search name, phone or email…" className="lg:w-[340px]" />
          <div className="flex flex-wrap gap-2">
            <Select value={status} onChange={setStatus} options={["All statuses", "Active", "New", "Inactive"]} />
            <Select value={doctor} onChange={setDoctor} options={["All doctors", ...doctors.map((d) => d.name)]} />
          </div>
        </div>
        <Table>
          <thead><tr><Th>Patient</Th><Th>Contact</Th><Th>Last visit</Th><Th className="text-right">Visits</Th><Th className="text-right">Total spending</Th><Th className="text-right">Balance</Th><Th>Status</Th></tr></thead>
          <tbody>
            {slice.map((p) => (
              <Tr key={p.id} onClick={() => router.push(`/patients/${p.id}`)}>
                <Td><span className="flex items-center gap-2.5"><Avatar name={p.name} size={30} /><span><span className="block font-medium">{p.name}</span><span className="block text-[11.5px] text-muted">{p.gender} · {2026 - parseInt(p.dob.slice(0, 4))} yrs</span></span></span></Td>
                <Td><span className="block">{p.phone}</span><span className="block text-[11.5px] text-muted">{p.email}</span></Td>
                <Td className="num text-muted">{fmtDate(p.lastVisit, { day: "numeric", month: "short", year: "numeric" })}</Td>
                <Td className="num text-right">{p.visits}</Td>
                <Td className="num text-right font-medium">{azn(p.spending)}</Td>
                <Td className={`num text-right ${p.balance > 0 ? "font-medium text-[#b84444]" : "text-muted"}`}>{p.balance > 0 ? azn(p.balance) : "—"}</Td>
                <Td><Badge tone={p.status === "Active" ? "success" : p.status === "New" ? "accent" : "neutral"}>{p.status}</Badge></Td>
              </Tr>
            ))}
            {slice.length === 0 && <tr><td colSpan={7} className="py-16 text-center text-muted">No patients found.</td></tr>}
          </tbody>
        </Table>
        <Pagination page={page} pages={pages} total={total} perPage={perPage} onChange={setPage} />
      </Card>
    </>
  );
}
