"use client";

import Link from "next/link";
import { ArrowLeft, Clock, DoorOpen, Mail, MapPin, Phone } from "lucide-react";
import { Avatar, Badge, Button, Card, CardHeader, DetailRow } from "@/components/ui/primitives";
import { Stat } from "@/components/shared/page";
import { branchTone } from "./branches-page";
import { azn } from "@/lib/utils";
import { type Branch, staff } from "@/data/mock-data";

export function BranchDetail({ branch: b }: { branch: Branch }) {
  const team = staff.filter((s) => s.branchId === b.id);
  return (
    <>
      <Link href="/branches" className="mb-4 inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-ink"><ArrowLeft className="size-3.5" />All branches</Link>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2"><h1 className="text-[20px] font-semibold tracking-tight">{b.name}</h1><Badge tone={branchTone(b.status)}>{b.status}</Badge></div>
          <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-muted"><MapPin className="size-3.5" />{b.address}</p>
        </div>
        <div className="flex gap-2"><Button>View schedule</Button><Button variant="primary">Edit branch</Button></div>
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Monthly revenue" value={azn(b.revenue)} delta={9.4} />
        <Stat label="Patients" value={String(b.patients)} delta={6.2} />
        <Stat label="Employees" value={String(b.employees)} />
        <Stat label="Treatment rooms" value={String(b.rooms)} sub="Utilisation 74%" />
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Team" sub={`${team.length} people shown`} />
          <ul className="px-5 pb-3 pt-2">
            {team.map((s) => (
              <li key={s.id} className="flex items-center gap-3 border-b border-line py-3 last:border-b-0">
                <Avatar name={s.name} size={34} />
                <div className="min-w-0 flex-1"><Link href={`/staff/${s.id}`} className="text-[13px] font-medium hover:text-accent">{s.name}</Link><p className="text-[12px] text-muted">{s.role} · {s.specialization}</p></div>
                <span className="num hidden text-[12px] text-muted sm:block">{s.hours}</span>
              </li>
            ))}
            {team.length === 0 && <p className="py-10 text-center text-[13px] text-muted">No staff assigned yet.</p>}
          </ul>
        </Card>
        <Card className="p-5">
          <h3 className="mb-1 text-[13.5px] font-semibold">Details</h3>
          <DetailRow label="Manager">{b.manager}</DetailRow>
          <DetailRow label="Hours"><span className="flex items-center gap-1"><Clock className="size-3.5 text-muted" />{b.hours}</span></DetailRow>
          <DetailRow label="Phone"><span className="flex items-center gap-1"><Phone className="size-3.5 text-muted" />{b.phone}</span></DetailRow>
          <DetailRow label="Email"><span className="flex items-center gap-1"><Mail className="size-3.5 text-muted" />{b.email}</span></DetailRow>
          <DetailRow label="Rooms"><span className="flex items-center gap-1"><DoorOpen className="size-3.5 text-muted" />{b.rooms}</span></DetailRow>
          <DetailRow label="District">{b.district}</DetailRow>
        </Card>
      </div>
    </>
  );
}
