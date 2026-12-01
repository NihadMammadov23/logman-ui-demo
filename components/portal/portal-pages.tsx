"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarClock, CreditCard, Download, FileText, MapPin, Phone, Pill, Stethoscope } from "lucide-react";
import { Avatar, Badge, Button, Card, CardHeader, Field, Input, Segmented, Select } from "@/components/ui/primitives";
import { StatusBadge } from "@/components/shared/page";
import { TODAY } from "@/lib/constants";
import { azn } from "@/lib/utils";
import { appointments, branchById, doctorById, endTime, fmtDate, invoices, medicalNotes, portalPatient as me, serviceById, type Appointment } from "@/data/mock-data";

const mine = appointments.filter((a) => a.patientId === me.id);
const upcoming = mine.filter((a) => a.date >= TODAY && (a.status === "Confirmed" || a.status === "Pending" || a.status === "In progress"));
const past = mine.filter((a) => a.date <= TODAY && (a.status === "Completed" || a.status === "No-show" || a.status === "Cancelled")).reverse();
const myInvoices = invoices.filter((i) => i.patientId === me.id);

function Title({ title, sub }: { title: string; sub?: string }) {
  return <div className="mb-5"><h1 className="text-[22px] font-semibold tracking-tight">{title}</h1>{sub && <p className="mt-0.5 text-[13px] text-muted">{sub}</p>}</div>;
}

function ApptCard({ a }: { a: Appointment }) {
  const s = serviceById(a.serviceId);
  return (
    <Card className="p-4">
      <div className="flex gap-4">
        <div className="flex w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-accent-soft/60 py-2">
          <span className="text-[10.5px] font-medium uppercase text-accent">{fmtDate(a.date, { month: "short" })}</span>
          <span className="num text-[20px] font-semibold leading-none text-accent">{fmtDate(a.date, { day: "numeric" })}</span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2"><p className="text-[14px] font-semibold">{s.name}</p><StatusBadge status={a.status} /></div>
          <p className="num mt-0.5 text-[12.5px] text-muted">{fmtDate(a.date, { weekday: "long" })} · {a.start}–{endTime(a.start, a.duration)}</p>
          <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-[#4a5058]"><Stethoscope className="size-3.5 text-muted" />{doctorById(a.doctorId).name}</p>
          <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[#4a5058]"><MapPin className="size-3.5 text-muted" />{branchById(a.branchId).name} · {a.room}</p>
        </div>
      </div>
      {a.date >= TODAY && a.status !== "Completed" && (
        <div className="mt-4 flex gap-2 border-t border-line pt-3"><Button size="sm" className="flex-1">Reschedule</Button><Button size="sm" variant="danger" className="flex-1">Cancel</Button></div>
      )}
    </Card>
  );
}

export function PortalDashboard() {
  const next = upcoming[0];
  const due = myInvoices.filter((i) => i.status !== "Paid").reduce((s, i) => s + i.amount, 0);
  return (
    <>
      <div className="mb-6 flex items-center gap-4">
        <Avatar name={me.name} size={52} />
        <div><h1 className="text-[22px] font-semibold tracking-tight">Welcome back, {me.name.split(" ")[0]}</h1><p className="text-[13px] text-muted">Aurelia Medical & Aesthetic Clinic · Patient portal</p></div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <Card className="relative overflow-hidden border-white/30 bg-accent p-5 text-white shadow-[0_14px_34px_-12px_rgba(0,119,252,.55)] md:col-span-2">
          <p className="text-[12px] font-medium uppercase tracking-wide text-white/70">Next appointment</p>
          {next ? (
            <>
              <p className="mt-2 text-[20px] font-semibold tracking-tight">{serviceById(next.serviceId).name}</p>
              <p className="num mt-1 text-[13.5px] text-white/85">{fmtDate(next.date, { weekday: "long", day: "numeric", month: "long" })} · {next.start}</p>
              <p className="mt-1 text-[13px] text-white/75">{doctorById(next.doctorId).name} · {branchById(next.branchId).name}</p>
              <div className="mt-5 flex gap-2"><Button size="sm" className="!border-white/20 !bg-white !text-accent">Add to calendar</Button><Button size="sm" className="!border-white/25 !bg-white/10 !text-white hover:!bg-white/20">Reschedule</Button></div>
            </>
          ) : <p className="mt-2 text-[14px] text-white/85">No upcoming visits. Book your next appointment below.</p>}
        </Card>
        <Card className="p-5">
          <p className="text-[12px] font-medium uppercase tracking-wide text-muted">Balance due</p>
          <p className="num mt-2 text-[26px] font-semibold tracking-tight">{azn(due)}</p>
          <p className="mt-1 text-[12.5px] text-muted">{due ? "1 invoice awaiting payment" : "You’re all paid up"}</p>
          <Link href="/patient/payments"><Button size="sm" className="mt-4 w-full">{due ? "Pay now" : "View payments"}</Button></Link>
        </Card>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-4">
        {[{ i: CalendarClock, l: "Book a visit" }, { i: FileText, l: "Request records" }, { i: Pill, l: "Prescriptions" }, { i: Phone, l: "Contact clinic" }].map((x) => (
          <button key={x.l} className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-left text-[13px] font-medium shadow-[0_1px_2px_rgba(23,25,28,.03)] transition-colors hover:bg-white/50">
            <span className="flex size-8 items-center justify-center rounded-lg bg-accent-soft/70 text-accent"><x.i className="size-4" /></span>{x.l}
          </button>
        ))}
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Card>
          <CardHeader title="Upcoming" right={<Link href="/patient/appointments" className="text-[12.5px] font-medium text-accent hover:underline">All</Link>} />
          <ul className="px-5 pb-3 pt-2">
            {upcoming.slice(0, 3).map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0"><div><p className="text-[13px] font-medium">{serviceById(a.serviceId).name}</p><p className="num text-[12px] text-muted">{fmtDate(a.date)} · {a.start}</p></div><StatusBadge status={a.status} /></li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Latest note from your doctor" sub={`${medicalNotes[0].doctor}`} />
          <div className="px-5 pb-5 pt-3"><p className="text-[13px] font-medium">{medicalNotes[0].title}</p><p className="mt-1 text-[13px] leading-relaxed text-[#4a5058]">{medicalNotes[0].body}</p></div>
        </Card>
      </div>
    </>
  );
}

export function PortalAppointments() {
  const [tab, setTab] = React.useState<"up" | "past">("up");
  const list = tab === "up" ? upcoming : past.slice(0, 8);
  return (
    <>
      <Title title="My appointments" sub="Manage your upcoming and past visits" />
      <div className="mb-4 flex items-center justify-between"><Segmented value={tab} onChange={setTab} options={[{ id: "up", label: `Upcoming (${upcoming.length})` }, { id: "past", label: "Past" }]} /><Button variant="primary">Book appointment</Button></div>
      <div className="grid gap-3 md:grid-cols-2">{list.map((a) => <ApptCard key={a.id} a={a} />)}</div>
      {list.length === 0 && <p className="py-16 text-center text-[13px] text-muted">Nothing here yet.</p>}
    </>
  );
}

export function PortalHistory() {
  return (
    <>
      <Title title="Medical history" sub="Notes, results and documents shared by your care team" />
      <div className="grid gap-3 md:grid-cols-3">
        <div className="space-y-3 md:col-span-2">
          {medicalNotes.map((n) => (
            <Card key={n.date + n.title} className="p-5">
              <div className="flex items-center justify-between gap-2"><h3 className="text-[14px] font-semibold">{n.title}</h3><span className="num text-[12px] text-muted">{fmtDate(n.date, { day: "numeric", month: "short", year: "numeric" })}</span></div>
              <p className="mt-0.5 text-[12.5px] text-muted">{n.doctor}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#4a5058]">{n.body}</p>
            </Card>
          ))}
        </div>
        <div className="space-y-3">
          <Card className="p-5">
            <h3 className="mb-3 text-[13.5px] font-semibold">Health summary</h3>
            {[["Blood type", me.blood], ["Allergies", me.allergies], ["Primary doctor", doctorById(me.doctorId).name]].map(([l, v]) => (
              <div key={l} className="flex justify-between border-b border-line py-2.5 text-[13px] last:border-b-0"><span className="text-muted">{l}</span><span className="font-medium">{v}</span></div>
            ))}
          </Card>
          <Card className="p-5">
            <h3 className="mb-3 text-[13.5px] font-semibold">Documents</h3>
            {["Skin analysis report", "Consent — botulinum toxin", "Treatment plan 2026"].map((d) => (
              <div key={d} className="flex items-center gap-2.5 border-b border-line py-2.5 text-[13px] last:border-b-0"><FileText className="size-4 text-muted" /><span className="flex-1 truncate">{d}</span><Download className="size-3.5 text-muted" /></div>
            ))}
          </Card>
        </div>
      </div>
    </>
  );
}

export function PortalPayments() {
  const due = myInvoices.filter((i) => i.status !== "Paid");
  return (
    <>
      <Title title="Payments" sub="Invoices and payment history" />
      <div className="grid gap-3 md:grid-cols-3">
        <Card className="p-5"><p className="text-[12px] text-muted">Balance due</p><p className="num mt-1 text-[24px] font-semibold">{azn(due.reduce((s, i) => s + i.amount, 0))}</p></Card>
        <Card className="p-5"><p className="text-[12px] text-muted">Total paid (2026)</p><p className="num mt-1 text-[24px] font-semibold">{azn(me.spending)}</p></Card>
        <Card className="p-5"><p className="text-[12px] text-muted">Saved card</p><p className="mt-1 flex items-center gap-2 text-[15px] font-semibold"><CreditCard className="size-4 text-muted" />•••• 4821</p></Card>
      </div>
      <Card className="mt-3">
        <CardHeader title="Invoices" />
        <ul className="px-5 pb-3 pt-2">
          {myInvoices.map((i) => (
            <li key={i.id} className="flex items-center gap-4 border-b border-line py-3.5 last:border-b-0">
              <div className="min-w-0 flex-1"><p className="num text-[13px] font-medium">{i.id}</p><p className="text-[12px] text-muted">{i.items[0].name} · {fmtDate(i.issued)}</p></div>
              <span className="num text-[13.5px] font-medium">{azn(i.amount)}</span>
              <Badge tone={i.status === "Paid" ? "success" : i.status === "Overdue" ? "danger" : "warning"}>{i.status}</Badge>
              {i.status !== "Paid" ? <Button size="sm" variant="primary">Pay</Button> : <Button size="sm" variant="ghost" aria-label="Download receipt" className="!px-2"><Download className="size-3.5" /></Button>}
            </li>
          ))}
          {myInvoices.length === 0 && <p className="py-12 text-center text-[13px] text-muted">No invoices yet.</p>}
        </ul>
      </Card>
    </>
  );
}

export function PortalProfile() {
  return (
    <>
      <Title title="My profile" sub="Keep your contact details up to date" />
      <Card className="p-6">
        <div className="mb-6 flex items-center gap-4"><Avatar name={me.name} size={64} /><div><p className="text-[16px] font-semibold">{me.name}</p><p className="text-[12.5px] text-muted">Patient since {me.since}</p></div></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name"><Input defaultValue={me.name} /></Field>
          <Field label="Date of birth"><Input type="date" defaultValue={me.dob} /></Field>
          <Field label="Phone"><Input defaultValue={me.phone} /></Field>
          <Field label="Email"><Input defaultValue={me.email} /></Field>
          <Field label="City"><Input defaultValue={me.city} /></Field>
          <Field label="Reminder preference"><Select value="SMS and email" onChange={() => {}} options={["SMS and email", "SMS only", "Email only"]} className="w-full" /></Field>
        </div>
        <div className="mt-6 flex justify-end gap-2 border-t border-line pt-4"><Button>Cancel</Button><Button variant="primary">Save changes</Button></div>
      </Card>
    </>
  );
}
