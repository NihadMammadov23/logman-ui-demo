"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { Avatar, Badge, Button, Card, Pagination, SearchInput, Select, Table, Td, Th, Tr } from "@/components/ui/primitives";
import { PageHeader, Stat } from "@/components/shared/page";
import { usePaged } from "@/lib/use-paged";
import { branchById, branches, staff } from "@/data/mock-data";

export const staffTone = (s: string) => (s === "Active" ? "success" : s === "On leave" ? "warning" : "neutral") as "success" | "warning" | "neutral";

export function StaffPage() {
  const router = useRouter();
  const [q, setQ] = React.useState("");
  const [role, setRole] = React.useState("All roles");
  const [branch, setBranch] = React.useState("All branches");
  const rows = staff.filter((s) => {
    if (q && !(s.name + s.specialization).toLowerCase().includes(q.toLowerCase())) return false;
    if (role !== "All roles" && s.role !== role) return false;
    if (branch !== "All branches" && branchById(s.branchId).name !== branch) return false;
    return true;
  });
  const { slice, page, setPage, pages, total, perPage } = usePaged(rows, 10);
  return (
    <>
      <PageHeader title="Staff" sub="Your care team and operations staff" actions={<Button variant="primary"><UserPlus className="size-3.5" />Add employee</Button>} />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Total staff" value={String(staff.length + 35)} sub="Across 3 branches" />
        <Stat label="Doctors" value={String(staff.filter((s) => s.role === "Doctor").length + 12)} />
        <Stat label="Receptionists" value="9" />
        <Stat label="Other employees" value="25" sub="Nursing, admin, finance" />
      </div>
      <Card className="mt-4 overflow-hidden">
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <SearchInput value={q} onChange={setQ} placeholder="Search by name or specialization…" className="lg:w-[340px]" />
          <div className="flex flex-wrap gap-2">
            <Select value={role} onChange={setRole} options={["All roles", "Doctor", "Receptionist", "Nurse", "Administrator", "Accountant"]} />
            <Select value={branch} onChange={setBranch} options={["All branches", ...branches.map((b) => b.name)]} />
          </div>
        </div>
        <Table>
          <thead><tr><Th>Employee</Th><Th>Role</Th><Th>Specialization</Th><Th>Branch</Th><Th>Working hours</Th><Th>Status</Th></tr></thead>
          <tbody>
            {slice.map((s) => (
              <Tr key={s.id} onClick={() => router.push(`/staff/${s.id}`)}>
                <Td><span className="flex items-center gap-2.5"><Avatar name={s.name} size={30} /><span><span className="block font-medium">{s.name}</span><span className="block text-[11.5px] text-muted">{s.email}</span></span></span></Td>
                <Td>{s.role}</Td>
                <Td className="text-muted">{s.specialization}</Td>
                <Td className="text-muted">{branchById(s.branchId).name}</Td>
                <Td className="num text-muted">{s.hours}</Td>
                <Td><Badge tone={staffTone(s.status)}>{s.status}</Badge></Td>
              </Tr>
            ))}
          </tbody>
        </Table>
        <Pagination page={page} pages={pages} total={total} perPage={perPage} onChange={setPage} />
      </Card>
    </>
  );
}
