"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, CalendarPlus, Mail, MapPin, Phone, Droplets, AlertTriangle, MessageSquare, FileText, Pencil } from "lucide-react";
import { Avatar, Badge, Button, Card, CardHeader, Table, Tabs, Td, Th, Tr, DetailRow } from "@/components/ui/primitives";
import { StatusBadge, Stat } from "@/components/shared/page";
import { useShell } from "@/components/layout/shell-context";
import { azn } from "@/lib/utils";
import { TODAY } from "@/lib/constants";
import { appointments, doctorById, endTime, fmtDate, invoices, medicalNotes, serviceById, type Patient } from "@/data/mock-data";

type Tab = "overview" | "appointments" | "records" | "financials" | "activity";

const activity = [
  { t: "Today, 10:42", d: "Checked in at Nizami Flagship", k: "visit" },
  { t: "Today, 09:15", d: "Appointment reminder SMS delivered", k: "msg" },
  { t: "6 Nov", d: "Invoice paid by card ending 4821", k: "pay" },
  { t: "2 Nov", d: "Medical notes updated by Dr. Hasanova", k: "note" },
  { t: "28 Oct", d: "Follow-up appointment booked online", k: "visit" },
  { t: "12 Aug", d: "Consent form signed for botulinum toxin", k: "note" },
];

export function PatientProfile({ patient: p }: { patient: Patient }) {
  const { setNewAppt } = useShell();
  const [tab, setTab] = React.useState<Tab>("overview");
  const appts = appointments.filter((a) => a.patientId === p.id);
  const upcoming = appts.filter((a) => a.date >= TODAY && a.status !== "Cancelled" && a.status !== "Completed" && a.status !== "No-show");
  const past = appts.filter((a) => a.date <= TODAY && (a.status === "Completed" || a.status === "No-show")).reverse();
  const inv = invoices.filter((i) => i.patientId === p.id);
  const age = 2026 - parseInt(p.dob.slice(0, 4));

  return (
    <>
      <Link href="/patients" className="mb-4 inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-ink"><ArrowLeft className="size-3.5" />All patients</Link>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={p.name} size={64} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[20px] font-semibold tracking-tight">{p.name}</h1>
                <Badge tone={p.status === "Active" ? "success" : p.status === "New" ? "accent" : "neutral"}>{p.status}</Badge>
              </div>
              <p className="mt-1 text-[13px] text-muted">{p.gender} · {age} years · Patient since {p.since} · ID <span className="num">{p.id.toUpperCase()}-{2000 + p.visits}</span></p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-[#4a5058]">
                <span className="flex items-center gap-1.5"><Phone className="size-3.5 text-muted" />{p.phone}</span>
                <span className="flex items-center gap-1.5"><Mail className="size-3.5 text-muted" />{p.email}</span>
                <span className="flex items-center gap-1.5"><MapPin className="size-3.5 text-muted" />{p.city}, Azerbaijan</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button><MessageSquare className="size-3.5 text-muted" />Message</Button>
            <Button><Pencil className="size-3.5 text-muted" />Edit</Button>
            <Button variant="primary" onClick={() => setNewAppt(true)}><CalendarPlus className="size-3.5" />Book visit</Button>
          </div>
        </div>
        <div className="grid grid-cols-2 border-t border-line md:grid-cols-4">
          {[
            ["Total visits", String(p.visits)],
            ["Lifetime spending", azn(p.spending)],
            ["Outstanding", p.balance ? azn(p.balance) : "₼0"],
            ["Last visit", fmtDate(p.lastVisit, { day: "numeric", month: "short", year: "numeric" })],
          ].map(([l, v], i) => (
            <div key={l} className={`px-5 py-3.5 ${i > 0 ? "md:border-l md:border-line" : ""} ${i % 2 === 1 ? "border-l border-line md:border-l" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}>
              <p className="text-[12px] text-muted">{l}</p>
              <p className={`num mt-0.5 text-[17px] font-semibold ${l === "Outstanding" && p.balance ? "text-[#b84444]" : ""}`}>{v}</p>
            </div>
          ))}
        </div>
      </Card>

      <Tabs
        className="mt-4"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "overview", label: "Overview" },
          { id: "appointments", label: "Appointments", count: appts.length },
          { id: "records", label: "Medical Records", count: medicalNotes.length },
          { id: "financials", label: "Financials" },
          { id: "activity", label: "Activity" },
        ]}
      />

      <div className="mt-4">
        {tab === "overview" && (
          <div className="grid gap-3 lg:grid-cols-3">
            <div className="space-y-3 lg:col-span-2">
              <Card>
                <CardHeader title="Upcoming appointments" />
                <ul className="px-5 pb-3 pt-2">
                  {upcoming.slice(0, 3).map((a) => (
                    <li key={a.id} className="flex items-center gap-4 border-b border-line py-3 last:border-b-0">
                      <div className="flex w-12 shrink-0 flex-col items-center rounded-lg bg-accent-soft/60 py-1.5">
                        <span className="text-[10.5px] font-medium uppercase text-accent">{fmtDate(a.date, { month: "short" })}</span>
                        <span className="num text-[16px] font-semibold leading-none text-accent">{fmtDate(a.date, { day: "numeric" })}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium">{serviceById(a.serviceId).name}</p>
                        <p className="num text-[12px] text-muted">{a.start}–{endTime(a.start, a.duration)} · {doctorById(a.doctorId).name}</p>
                      </div>
                      <StatusBadge status={a.status} />
                    </li>
                  ))}
                  {upcoming.length === 0 && <p className="py-8 text-center text-[13px] text-muted">No upcoming appointments.</p>}
                </ul>
              </Card>
              <Card>
                <CardHeader title="Recent visits" />
                <Table className="mt-2">
                  <thead><tr><Th>Date</Th><Th>Service</Th><Th>Doctor</Th><Th className="text-right">Amount</Th></tr></thead>
                  <tbody>
                    {past.slice(0, 4).map((a) => (
                      <Tr key={a.id}>
                        <Td className="num text-muted">{fmtDate(a.date, { day: "numeric", month: "short", year: "numeric" })}</Td>
                        <Td>{serviceById(a.serviceId).name}</Td>
                        <Td className="text-muted">{doctorById(a.doctorId).name}</Td>
                        <Td className="num text-right font-medium">{azn(a.price)}</Td>
                      </Tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
              <Card>
                <CardHeader title="Latest medical note" sub={`${medicalNotes[0].doctor} · ${fmtDate(medicalNotes[0].date, { day: "numeric", month: "short", year: "numeric" })}`} />
                <div className="px-5 pb-5 pt-3">
                  <p className="text-[13px] font-medium">{medicalNotes[0].title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#4a5058]">{medicalNotes[0].body}</p>
                </div>
              </Card>
            </div>
            <div className="space-y-3">
              <Card className="p-5">
                <h3 className="mb-2 text-[13.5px] font-semibold">Clinical summary</h3>
                <DetailRow label="Date of birth"><span className="num">{fmtDate(p.dob, { day: "numeric", month: "short", year: "numeric" })}</span></DetailRow>
                <DetailRow label="Blood type"><span className="flex items-center gap-1"><Droplets className="size-3.5 text-danger" />{p.blood}</span></DetailRow>
                <DetailRow label="Primary doctor">{doctorById(p.doctorId).name}</DetailRow>
                <DetailRow label="Allergies"><span className="flex items-center gap-1">{p.allergies !== "None known" && <AlertTriangle className="size-3.5 text-warning" />}{p.allergies}</span></DetailRow>
              </Card>
              <Card className="p-5">
                <h3 className="mb-3 text-[13.5px] font-semibold">Documents</h3>
                {["Consent form — botulinum toxin.pdf", "Skin analysis report.pdf", "ID verification.jpg"].map((d) => (
                  <div key={d} className="flex items-center gap-2.5 border-b border-line py-2.5 text-[13px] last:border-b-0"><FileText className="size-4 text-muted" /><span className="truncate">{d}</span></div>
                ))}
              </Card>
            </div>
          </div>
        )}

        {tab === "appointments" && (
          <Card>
            <Table>
              <thead><tr><Th>Date</Th><Th>Time</Th><Th>Service</Th><Th>Doctor</Th><Th className="text-right">Price</Th><Th>Status</Th></tr></thead>
              <tbody>
                {[...appts].reverse().slice(0, 12).map((a) => (
                  <Tr key={a.id}>
                    <Td className="num">{fmtDate(a.date, { day: "numeric", month: "short", year: "numeric" })}</Td>
                    <Td className="num text-muted">{a.start}–{endTime(a.start, a.duration)}</Td>
                    <Td>{serviceById(a.serviceId).name}</Td>
                    <Td className="text-muted">{doctorById(a.doctorId).name}</Td>
                    <Td className="num text-right font-medium">{azn(a.price)}</Td>
                    <Td><StatusBadge status={a.status} /></Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </Card>
        )}

        {tab === "records" && (
          <div className="space-y-3">
            {medicalNotes.map((n) => (
              <Card key={n.date + n.title} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[14px] font-semibold">{n.title}</h3>
                  <span className="num text-[12px] text-muted">{fmtDate(n.date, { day: "numeric", month: "long", year: "numeric" })}</span>
                </div>
                <p className="mt-0.5 text-[12.5px] text-muted">{n.doctor}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#4a5058]">{n.body}</p>
              </Card>
            ))}
          </div>
        )}

        {tab === "financials" && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <Stat label="Lifetime spending" value={azn(p.spending)} />
              <Stat label="Paid invoices" value={String(inv.filter((i) => i.status === "Paid").length)} />
              <Stat label="Outstanding" value={azn(p.balance)} />
              <Stat label="Avg. per visit" value={azn(Math.round(p.spending / Math.max(p.visits, 1)))} />
            </div>
            <Card>
              <CardHeader title="Payment history" />
              <Table className="mt-2">
                <thead><tr><Th>Invoice</Th><Th>Issued</Th><Th>Due</Th><Th className="text-right">Amount</Th><Th>Status</Th></tr></thead>
                <tbody>
                  {inv.map((i) => (
                    <Tr key={i.id}>
                      <Td className="num font-medium">{i.id}</Td>
                      <Td className="num text-muted">{fmtDate(i.issued)}</Td>
                      <Td className="num text-muted">{fmtDate(i.due)}</Td>
                      <Td className="num text-right font-medium">{azn(i.amount)}</Td>
                      <Td><Badge tone={i.status === "Paid" ? "success" : i.status === "Overdue" ? "danger" : "warning"}>{i.status}</Badge></Td>
                    </Tr>
                  ))}
                  {inv.length === 0 && <tr><td colSpan={5} className="py-12 text-center text-muted">No invoices yet.</td></tr>}
                </tbody>
              </Table>
            </Card>
          </div>
        )}

        {tab === "activity" && (
          <Card className="p-5">
            <ol className="relative ml-2 border-l border-line">
              {activity.map((a) => (
                <li key={a.d} className="relative pb-6 pl-6 last:pb-0">
                  <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border-2 border-white bg-accent ring-1 ring-line" />
                  <p className="text-[13px] font-medium">{a.d}</p>
                  <p className="num text-[12px] text-muted">{a.t}</p>
                </li>
              ))}
            </ol>
          </Card>
        )}
      </div>
    </>
  );
}
