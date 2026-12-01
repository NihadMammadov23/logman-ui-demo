"use client";

import * as React from "react";
import { Modal, Button, Field, Input, Select } from "@/components/ui/primitives";
import { doctors, services, patients, branches } from "@/data/mock-data";
import { TODAY } from "@/lib/constants";

export function NewAppointmentModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [svc, setSvc] = React.useState(services[5].name);
  const service = services.find((s) => s.name === svc)!;
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="New appointment"
      sub="Schedule a visit for an existing or new patient."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={onClose}>Create appointment</Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="Patient">
            <Select value={patients[0].name} onChange={() => {}} options={patients.map((p) => p.name)} className="w-full" />
          </Field>
        </div>
        <Field label="Service">
          <Select value={svc} onChange={setSvc} options={services.filter((s) => s.status === "Active").map((s) => s.name)} className="w-full" />
        </Field>
        <Field label="Doctor">
          <Select value={doctors.find((d) => d.id === service.doctorId)!.name} onChange={() => {}} options={doctors.map((d) => d.name)} className="w-full" />
        </Field>
        <Field label="Date">
          <Input type="date" defaultValue={TODAY} />
        </Field>
        <Field label="Time">
          <Input type="time" defaultValue="10:30" />
        </Field>
        <Field label="Branch">
          <Select value={branches[0].name} onChange={() => {}} options={branches.filter((b) => b.status === "Open").map((b) => b.name)} className="w-full" />
        </Field>
        <Field label="Duration & price" hint="Calculated from the selected service">
          <div className="num flex h-9 items-center rounded-lg border border-line bg-white/40 px-3 text-[13px] text-muted">{service.duration} min · ₼{service.price}</div>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Notes">
            <textarea rows={3} placeholder="Add internal notes for the care team…" className="w-full resize-none rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-[13px] placeholder:text-[#a3a9b0] focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/10" />
          </Field>
        </div>
      </div>
    </Modal>
  );
}

export function AddPatientModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add patient"
      sub="Create a new patient record."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={onClose}>Save patient</Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name"><Input placeholder="Leyla" /></Field>
        <Field label="Last name"><Input placeholder="Huseynova" /></Field>
        <Field label="Phone"><Input placeholder="+994 50 000 00 00" /></Field>
        <Field label="Email"><Input type="email" placeholder="name@mail.az" /></Field>
        <Field label="Date of birth"><Input type="date" /></Field>
        <Field label="Gender"><Select value="Female" onChange={() => {}} options={["Female", "Male"]} className="w-full" /></Field>
        <div className="sm:col-span-2">
          <Field label="Primary doctor"><Select value={doctors[0].name} onChange={() => {}} options={doctors.map((d) => d.name)} className="w-full" /></Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Allergies / medical alerts"><Input placeholder="None known" /></Field>
        </div>
      </div>
    </Modal>
  );
}
