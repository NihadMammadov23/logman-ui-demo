"use client";

import Link from "next/link";
import { ArrowLeft, Mail, Phone, Star, MapPin } from "lucide-react";
import { Avatar, Badge, Button, Card, CardHeader, DetailRow, Table, Td, Th, Tr } from "@/components/ui/primitives";
import { StatusBadge } from "@/components/shared/page";
import { staffTone } from "./staff-page";
import { azn } from "@/lib/utils";
import { TODAY } from "@/lib/constants";
import { appointments, branchById, endTime, fmtDate, patientById, serviceById, services, type Staff } from "@/data/mock-data";

export function StaffProfile({ member: s }: { member: Staff }) {
  const isDoc = s.role === "Doctor";
  const appts = appointments.filter((a) => a.doctorId === s.id && a.date >= TODAY).slice(0, 6);
  const svc = services.filter((x) => x.doctorId === s.id);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const on = s.hours.includes("Mon–Sat") ? 6 : s.hours.includes("Tue–Sat") ? 6 : s.hours.includes("Wed–Sun") ? 6 : 5;
  return (
    <>
      <Link href="/staff" className="mb-4 inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-ink"><ArrowLeft className="size-3.5" />All staff</Link>
      <Card className="p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={s.name} size={64} />
            <div>
              <div className="flex items-center gap-2"><h1 className="text-[20px] font-semibold tracking-tight">{s.name}</h1><Badge tone={staffTone(s.status)}>{s.status}</Badge></div>
              <p className="mt-1 text-[13px] text-muted">{s.role} · {s.specialization}</p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-[#4a5058]">
                <span className="flex items-center gap-1.5"><Phone className="size-3.5 text-muted" />{s.phone}</span>
                <span className="flex items-center gap-1.5"><Mail className="size-3.5 text-muted" />{s.email}</span>
                <span className="flex items-center gap-1.5"><MapPin className="size-3.5 text-muted" />{branchById(s.branchId).name}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2"><Button>Message</Button><Button variant="primary">Edit profile</Button></div>
        </div>
      </Card>

      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {isDoc && (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[["Patients", String(s.patients)], ["Rating", `${s.rating}`], ["Revenue (Nov)", azn(s.revenue)], ["Experience", s.experience]].map(([l, v]) => (
                <Card key={l} className="p-4"><p className="text-[12px] text-muted">{l}</p><p className="num mt-1 flex items-center gap-1 text-[20px] font-semibold">{l === "Rating" && <Star className="size-4 fill-warning text-warning" />}{v}</p></Card>
              ))}
            </div>
          )}
          {isDoc && (
            <Card>
              <CardHeader title="Upcoming appointments" />
              <Table className="mt-2">
                <thead><tr><Th>Date</Th><Th>Time</Th><Th>Patient</Th><Th>Service</Th><Th>Status</Th></tr></thead>
                <tbody>
                  {appts.map((a) => (
                    <Tr key={a.id}>
                      <Td className="num">{fmtDate(a.date)}</Td>
                      <Td className="num text-muted">{a.start}–{endTime(a.start, a.duration)}</Td>
                      <Td>{patientById(a.patientId).name}</Td>
                      <Td className="text-muted">{serviceById(a.serviceId).name}</Td>
                      <Td><StatusBadge status={a.status} /></Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </Card>
          )}
          {isDoc && svc.length > 0 && (
            <Card>
              <CardHeader title="Services offered" />
              <ul className="px-5 pb-3 pt-2">
                {svc.map((x) => (
                  <li key={x.id} className="flex items-center justify-between border-b border-line py-2.5 text-[13px] last:border-b-0"><span>{x.name}</span><span className="num text-muted">{x.duration} min · {azn(x.price)}</span></li>
                ))}
              </ul>
            </Card>
          )}
          {!isDoc && <Card className="p-5"><h3 className="text-[13.5px] font-semibold">Responsibilities</h3><p className="mt-2 text-[13px] leading-relaxed text-[#4a5058]">{s.specialization} for {branchById(s.branchId).name}. Reports to the clinic administrator and participates in the weekly operations review.</p></Card>}
        </div>
        <div className="space-y-3">
          <Card className="p-5">
            <h3 className="mb-3 text-[13.5px] font-semibold">Weekly schedule</h3>
            <div className="grid grid-cols-7 gap-1.5">
              {days.map((d, i) => (
                <div key={d} className={`rounded-lg py-2 text-center text-[11.5px] font-medium ${i < on ? "bg-accent-soft text-accent" : "bg-black/[0.04] text-[#a3a9b0]"}`}>{d}</div>
              ))}
            </div>
            <p className="num mt-3 text-[12.5px] text-muted">{s.hours}</p>
          </Card>
          <Card className="p-5">
            <h3 className="mb-1 text-[13.5px] font-semibold">Employment</h3>
            <DetailRow label="Joined">{s.since}</DetailRow>
            <DetailRow label="Branch">{branchById(s.branchId).name}</DetailRow>
            <DetailRow label="Role">{s.role}</DetailRow>
            <DetailRow label="Contract">Full-time</DetailRow>
          </Card>
        </div>
      </div>
    </>
  );
}
