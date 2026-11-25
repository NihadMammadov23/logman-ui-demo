"use client";

import * as React from "react";
import { Download, Filter, MoreHorizontal, Plus, Eye, CalendarClock, XCircle } from "lucide-react";
import { Avatar, Button, Card, Pagination, Popover, MenuItem, SearchInput, Select, Table, Td, Th, Tabs, Tr } from "@/components/ui/primitives";
import { PageHeader, Stat, StatusBadge } from "@/components/shared/page";
import { AppointmentDrawer } from "@/components/shared/appointment-drawer";
import { useShell } from "@/components/layout/shell-context";
import { usePaged } from "@/lib/use-paged";
import { azn } from "@/lib/utils";
import { TODAY } from "@/lib/constants";
import { appointments, doctors, doctorById, endTime, fmtDate, patientById, serviceById, services, type Appointment, type ApptStatus } from "@/data/mock-data";

type Tab = "All" | ApptStatus;

export function AppointmentsPage() {
  const { setNewAppt } = useShell();
  const [q, setQ] = React.useState("");
  const [tab, setTab] = React.useState<Tab>("All");
  const [doctor, setDoctor] = React.useState("All doctors");
  const [service, setService] = React.useState("All services");
  const [open, setOpen] = React.useState<Appointment | null>(null);

  const base = React.useMemo(
    () =>
      appointments.filter((a) => {
        if (doctor !== "All doctors" && doctorById(a.doctorId).name !== doctor) return false;
        if (service !== "All services" && serviceById(a.serviceId).name !== service) return false;
        if (q && !(patientById(a.patientId).name + a.id).toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      }),
    [q, doctor, service]
  );
  const rows = tab === "All" ? base : base.filter((a) => a.status === tab);
  const sorted = [...rows].sort((a, b) => (b.date + b.start).localeCompare(a.date + a.start));
  const { slice, page, setPage, pages, total, perPage } = usePaged(sorted, 10);
  const count = (s: ApptStatus) => base.filter((a) => a.status === s).length;

  const today = appointments.filter((a) => a.date === TODAY);
  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "All", label: "All", count: base.length },
    { id: "Confirmed", label: "Confirmed", count: count("Confirmed") },
    { id: "Pending", label: "Pending", count: count("Pending") },
    { id: "In progress", label: "In progress", count: count("In progress") },
    { id: "Completed", label: "Completed", count: count("Completed") },
    { id: "Cancelled", label: "Cancelled", count: count("Cancelled") },
    { id: "No-show", label: "No-show", count: count("No-show") },
  ];

  return (
    <>
      <PageHeader
        title="Appointments"
        sub="Manage and track every visit across your branches"
        actions={
          <>
            <Button><Download className="size-3.5 text-muted" />Export</Button>
            <Button variant="primary" onClick={() => setNewAppt(true)}><Plus className="size-3.5" />New appointment</Button>
          </>
        }
      />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Today" value={String(today.length)} sub={`${today.filter((a) => a.status === "Completed").length} completed so far`} />
        <Stat label="Upcoming this week" value={String(appointments.filter((a) => a.date > TODAY && a.date <= "2026-11-15").length)} delta={6.4} />
        <Stat label="Cancellation rate" value="5.6%" delta={-1.2} invert />
        <Stat label="Avg. revenue / visit" value={azn(Math.round(appointments.filter((a) => a.status === "Completed").reduce((s, a) => s + a.price, 0) / appointments.filter((a) => a.status === "Completed").length))} delta={3.1} />
      </div>

      <Card className="mt-4 overflow-hidden">
        <div className="flex flex-col gap-3 px-4 pt-3 lg:flex-row lg:items-center lg:justify-between">
          <SearchInput value={q} onChange={setQ} placeholder="Search patient or appointment ID…" className="lg:w-[320px]" />
          <div className="flex flex-wrap items-center gap-2">
            <Select value={doctor} onChange={setDoctor} options={["All doctors", ...doctors.map((d) => d.name)]} />
            <Select value={service} onChange={setService} options={["All services", ...services.map((s) => s.name)]} className="max-w-[200px]" />
            <Button><Filter className="size-3.5 text-muted" />More filters</Button>
          </div>
        </div>
        <Tabs tabs={tabs} value={tab} onChange={(t) => { setTab(t); setPage(1); }} className="mt-2 px-2" />
        <Table>
          <thead>
            <tr><Th>Patient</Th><Th>Doctor</Th><Th>Service</Th><Th>Date</Th><Th>Time</Th><Th>Duration</Th><Th className="text-right">Price</Th><Th>Status</Th><Th className="w-10" /></tr>
          </thead>
          <tbody>
            {slice.map((a) => (
              <Tr key={a.id} onClick={() => setOpen(a)}>
                <Td><span className="flex items-center gap-2.5"><Avatar name={patientById(a.patientId).name} size={28} /><span><span className="block font-medium">{patientById(a.patientId).name}</span><span className="num block text-[11.5px] text-muted">{a.id}</span></span></span></Td>
                <Td className="text-muted">{doctorById(a.doctorId).name}</Td>
                <Td className="max-w-[220px] truncate text-muted">{serviceById(a.serviceId).name}</Td>
                <Td className="num">{fmtDate(a.date, { day: "numeric", month: "short", year: "numeric" })}</Td>
                <Td className="num text-muted">{a.start}–{endTime(a.start, a.duration)}</Td>
                <Td className="num text-muted">{a.duration} min</Td>
                <Td className="num text-right font-medium">{azn(a.price)}</Td>
                <Td><StatusBadge status={a.status} /></Td>
                <Td className="!pr-3" onClick={(e) => e.stopPropagation()}>
                  <Popover
                    width={190}
                    trigger={({ toggle }) => <button onClick={toggle} aria-label="Actions" className="rounded-md p-1 text-muted hover:bg-black/5 hover:text-ink"><MoreHorizontal className="size-4" /></button>}
                  >
                    {(close) => (
                      <>
                        <MenuItem icon={<Eye className="size-4" />} onClick={() => { close(); setOpen(a); }}>View details</MenuItem>
                        <MenuItem icon={<CalendarClock className="size-4" />} onClick={close}>Reschedule</MenuItem>
                        <MenuItem icon={<XCircle className="size-4" />} danger onClick={close}>Cancel</MenuItem>
                      </>
                    )}
                  </Popover>
                </Td>
              </Tr>
            ))}
            {slice.length === 0 && <tr><td colSpan={9} className="py-16 text-center text-muted">No appointments match your filters.</td></tr>}
          </tbody>
        </Table>
        <Pagination page={page} pages={pages} total={total} perPage={perPage} onChange={setPage} />
      </Card>
      <AppointmentDrawer appt={open} onClose={() => setOpen(null)} />
    </>
  );
}
