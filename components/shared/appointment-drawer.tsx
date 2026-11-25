"use client";

import Link from "next/link";
import { CalendarClock, MapPin, Phone, Stethoscope, StickyNote, DoorOpen } from "lucide-react";
import { Avatar, Button, Drawer, DetailRow } from "@/components/ui/primitives";
import { StatusBadge } from "@/components/shared/page";
import { type Appointment, patientById, doctorById, serviceById, branchById, endTime, fmtDate } from "@/data/mock-data";
import { azn } from "@/lib/utils";

export function AppointmentDrawer({ appt, onClose }: { appt: Appointment | null; onClose: () => void }) {
  const a = appt;
  const patient = a ? patientById(a.patientId) : null;
  const doctor = a ? doctorById(a.doctorId) : null;
  const service = a ? serviceById(a.serviceId) : null;
  const branch = a ? branchById(a.branchId) : null;
  return (
    <Drawer
      open={!!a}
      onClose={onClose}
      title={a ? `Appointment ${a.id}` : ""}
      sub={a ? `${fmtDate(a.date, { weekday: "long", day: "numeric", month: "long" })} · ${a.start}–${endTime(a.start, a.duration)}` : ""}
      footer={
        <>
          <Button variant="danger">Cancel appointment</Button>
          <Button>Reschedule</Button>
          <Button variant="primary">Check in</Button>
        </>
      }
    >
      {a && patient && doctor && service && branch && (
        <div className="space-y-5">
          <div className="flex items-center gap-3 rounded-xl border border-line bg-[#fafbfc] p-3.5">
            <Avatar name={patient.name} size={44} />
            <div className="min-w-0 flex-1">
              <Link href={`/patients/${patient.id}`} className="text-[14px] font-semibold hover:text-accent">{patient.name}</Link>
              <p className="flex items-center gap-1 text-[12.5px] text-muted"><Phone className="size-3" />{patient.phone}</p>
            </div>
            <StatusBadge status={a.status} />
          </div>

          <div>
            <h4 className="mb-1 text-[11.5px] font-medium uppercase tracking-wide text-muted">Visit</h4>
            <DetailRow label="Service">{service.name}</DetailRow>
            <DetailRow label="Doctor">{doctor.name}</DetailRow>
            <DetailRow label="Date & time"><span className="num">{fmtDate(a.date)} · {a.start}</span></DetailRow>
            <DetailRow label="Duration"><span className="num">{a.duration} min</span></DetailRow>
            <DetailRow label="Location">{branch.name} · {a.room}</DetailRow>
            <DetailRow label="Price"><span className="num">{azn(a.price)}</span></DetailRow>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { i: CalendarClock, l: "Booked", v: "Online" },
              { i: Stethoscope, l: "Visits", v: String(patient.visits) },
              { i: DoorOpen, l: "Room", v: a.room.replace("Room ", "R") },
            ].map((x) => (
              <div key={x.l} className="rounded-lg border border-line p-2.5">
                <x.i className="size-3.5 text-muted" />
                <p className="num mt-1.5 text-[14px] font-semibold">{x.v}</p>
                <p className="text-[11.5px] text-muted">{x.l}</p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="mb-2 flex items-center gap-1.5 text-[11.5px] font-medium uppercase tracking-wide text-muted"><StickyNote className="size-3.5" />Notes</h4>
            <p className="rounded-lg border border-line bg-[#fafbfc] p-3 text-[13px] leading-relaxed text-[#4a5058]">{a.notes}</p>
          </div>

          <div>
            <h4 className="mb-2 flex items-center gap-1.5 text-[11.5px] font-medium uppercase tracking-wide text-muted"><MapPin className="size-3.5" />Branch</h4>
            <p className="text-[13px] text-[#4a5058]">{branch.address}</p>
          </div>
        </div>
      )}
    </Drawer>
  );
}
