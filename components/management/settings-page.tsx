"use client";

import * as React from "react";
import { Bell, Building2, Clock, GitBranch, Palette, ShieldCheck, SlidersHorizontal, UserRound, Camera } from "lucide-react";
import { Avatar, Badge, Button, Card, Field, Input, Select, Toggle } from "@/components/ui/primitives";
import { PageHeader } from "@/components/shared/page";
import { cn } from "@/lib/utils";
import { branches, staff } from "@/data/mock-data";

const sections = [
  { id: "general", label: "General", icon: SlidersHorizontal },
  { id: "clinic", label: "Clinic information", icon: Building2 },
  { id: "hours", label: "Working hours", icon: Clock },
  { id: "branch", label: "Branch settings", icon: GitBranch },
  { id: "permissions", label: "Staff and permissions", icon: ShieldCheck },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "profile", label: "Profile", icon: UserRound },
] as const;
type Sec = (typeof sections)[number]["id"];

function Section({ title, sub, children, footer = true }: { title: string; sub: string; children: React.ReactNode; footer?: boolean }) {
  return (
    <Card>
      <div className="border-b border-line px-6 py-4"><h2 className="text-[15px] font-semibold tracking-tight">{title}</h2><p className="mt-0.5 text-[12.5px] text-muted">{sub}</p></div>
      <div className="px-6 py-5">{children}</div>
      {footer && <div className="flex justify-end gap-2 border-t border-line px-6 py-3.5"><Button>Discard</Button><Button variant="primary">Save changes</Button></div>}
    </Card>
  );
}

function ToggleRow({ title, sub, on: initial = false }: { title: string; sub: string; on?: boolean }) {
  const [on, setOn] = React.useState(initial);
  return (
    <div className="flex items-center justify-between gap-6 border-b border-line py-3.5 last:border-b-0">
      <div><p className="text-[13px] font-medium">{title}</p><p className="text-[12px] text-muted">{sub}</p></div>
      <Toggle checked={on} onChange={setOn} />
    </div>
  );
}

function Hours() {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const [open, setOpen] = React.useState<boolean[]>([true, true, true, true, true, true, false]);
  return (
    <div>
      {days.map((d, i) => (
        <div key={d} className="flex flex-wrap items-center gap-4 border-b border-line py-3 last:border-b-0">
          <div className="flex w-40 items-center gap-3"><Toggle checked={open[i]} onChange={(v) => setOpen((o) => o.map((x, j) => (j === i ? v : x)))} /><span className="text-[13px] font-medium">{d}</span></div>
          {open[i] ? (
            <div className="flex items-center gap-2"><Input type="time" defaultValue="09:00" className="w-[120px]" /><span className="text-muted">to</span><Input type="time" defaultValue={i === 5 ? "15:00" : "19:00"} className="w-[120px]" /></div>
          ) : <span className="text-[13px] text-muted">Closed</span>}
        </div>
      ))}
    </div>
  );
}

export function SettingsPage() {
  const [sec, setSec] = React.useState<Sec>("general");
  const [theme, setTheme] = React.useState("Light");
  const [density, setDensity] = React.useState("Comfortable");
  return (
    <>
      <PageHeader title="Settings" sub="Manage your clinic, team and preferences" />
      <div className="grid gap-5 lg:grid-cols-[230px_1fr]">
        <nav className="scroll-thin flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
          {sections.map((s) => (
            <button key={s.id} onClick={() => setSec(s.id)} className={cn("flex h-9 shrink-0 items-center gap-2.5 rounded-lg px-3 text-[13px] font-medium transition-colors", sec === s.id ? "bg-white text-ink shadow-[0_1px_3px_rgba(23,25,28,.08)] ring-1 ring-line" : "text-[#5c636b] hover:bg-black/[0.035] hover:text-ink")}>
              <s.icon className={cn("size-4", sec === s.id ? "text-accent" : "text-[#8a9199]")} strokeWidth={1.8} />{s.label}
            </button>
          ))}
        </nav>

        <div className="min-w-0">
          {sec === "general" && (
            <Section title="General" sub="Language, region and booking defaults.">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Language"><Select value="English" onChange={() => {}} options={["English", "Azərbaycan dili", "Русский"]} className="w-full" /></Field>
                <Field label="Time zone"><Select value="(UTC+04:00) Baku" onChange={() => {}} options={["(UTC+04:00) Baku"]} className="w-full" /></Field>
                <Field label="Currency"><Select value="AZN — Azerbaijani manat" onChange={() => {}} options={["AZN — Azerbaijani manat"]} className="w-full" /></Field>
                <Field label="Date format"><Select value="DD/MM/YYYY" onChange={() => {}} options={["DD/MM/YYYY", "MM/DD/YYYY"]} className="w-full" /></Field>
                <Field label="Default appointment length" hint="Used when a service has no duration."><Select value="30 minutes" onChange={() => {}} options={["15 minutes", "30 minutes", "45 minutes", "60 minutes"]} className="w-full" /></Field>
                <Field label="Booking window"><Select value="90 days ahead" onChange={() => {}} options={["30 days ahead", "60 days ahead", "90 days ahead"]} className="w-full" /></Field>
              </div>
              <div className="mt-4"><ToggleRow title="Allow online booking" sub="Patients can book from your public page and the patient portal." on /><ToggleRow title="Require deposit for aesthetic procedures" sub="Collect 20% at the time of booking." /></div>
            </Section>
          )}
          {sec === "clinic" && (
            <Section title="Clinic information" sub="Shown on invoices, reminders and the patient portal.">
              <div className="mb-5 flex items-center gap-4"><span className="flex size-16 items-center justify-center rounded-xl bg-accent-soft text-[22px] font-semibold text-accent">A</span><div><Button size="sm"><Camera className="size-3.5 text-muted" />Upload logo</Button><p className="mt-1.5 text-[12px] text-muted">PNG or SVG, at least 256 px.</p></div></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2"><Field label="Clinic name"><Input defaultValue="Aurelia Medical & Aesthetic Clinic" /></Field></div>
                <Field label="Legal entity"><Input defaultValue="Aurelia Health MMC" /></Field>
                <Field label="Tax ID (VÖEN)"><Input defaultValue="1403 2218 91" className="num" /></Field>
                <Field label="Phone"><Input defaultValue="+994 12 498 20 20" /></Field>
                <Field label="Email"><Input defaultValue="hello@aurelia.az" /></Field>
                <div className="sm:col-span-2"><Field label="Address"><Input defaultValue="28 Nizami Street, Sabail, Baku, Azerbaijan" /></Field></div>
                <div className="sm:col-span-2"><Field label="Website"><Input defaultValue="https://aurelia.az" /></Field></div>
              </div>
            </Section>
          )}
          {sec === "hours" && <Section title="Working hours" sub="Default opening hours for new branches."><Hours /></Section>}
          {sec === "branch" && (
            <Section title="Branch settings" sub="Per-branch configuration." footer={false}>
              <ul>{branches.map((b) => (
                <li key={b.id} className="flex items-center justify-between gap-3 border-b border-line py-3.5 last:border-b-0">
                  <div><p className="text-[13px] font-medium">{b.name}</p><p className="text-[12px] text-muted">{b.address}</p></div>
                  <div className="flex items-center gap-3"><Badge tone={b.status === "Open" ? "success" : "warning"}>{b.status}</Badge><Button size="sm">Configure</Button></div>
                </li>))}</ul>
            </Section>
          )}
          {sec === "permissions" && (
            <Section title="Staff and permissions" sub="Control what each role can see and do." footer={false}>
              <div className="scroll-thin overflow-x-auto"><table className="w-full min-w-[560px] text-[13px]">
                <thead><tr className="border-b border-line text-left text-[11.5px] uppercase tracking-wide text-muted"><th className="pb-2.5 font-medium">Permission</th>{["Doctor", "Reception", "Accountant", "Admin"].map((r) => <th key={r} className="pb-2.5 text-center font-medium">{r}</th>)}</tr></thead>
                <tbody>
                  {[["View patients", 1, 1, 0, 1], ["Edit medical records", 1, 0, 0, 1], ["Manage appointments", 1, 1, 0, 1], ["View financials", 0, 0, 1, 1], ["Issue refunds", 0, 0, 1, 1], ["Manage staff", 0, 0, 0, 1]].map(([l, ...v]) => (
                    <tr key={String(l)} className="border-b border-line last:border-b-0"><td className="py-3">{l}</td>{v.map((x, i) => <td key={i} className="py-3 text-center"><span className={cn("inline-flex size-5 items-center justify-center rounded-md text-[11px] font-semibold", x ? "bg-accent-soft text-accent" : "bg-black/[0.04] text-[#c0c5cb]")}>{x ? "✓" : "–"}</span></td>)}</tr>
                  ))}
                </tbody></table></div>
              <p className="mt-4 text-[12px] text-muted">{staff.length} team members assigned to roles.</p>
            </Section>
          )}
          {sec === "notifications" && (
            <Section title="Notifications" sub="Choose what you’re alerted about.">
              <ToggleRow title="Appointment reminders to patients" sub="SMS 24 hours before each visit." on />
              <ToggleRow title="New online booking" sub="Notify reception when a patient books online." on />
              <ToggleRow title="Cancellations and no-shows" sub="Alert the assigned doctor immediately." on />
              <ToggleRow title="Overdue invoices" sub="Weekly digest to finance." />
              <ToggleRow title="Daily summary email" sub="Delivered every morning at 08:00." on />
            </Section>
          )}
          {sec === "appearance" && (
            <Section title="Appearance" sub="Personalise how LOGMAN looks for you.">
              <p className="mb-2 text-[12px] font-medium text-[#4a5058]">Theme</p>
              <div className="grid max-w-md grid-cols-3 gap-3">
                {["Light", "Dark", "System"].map((t) => (
                  <button key={t} onClick={() => setTheme(t)} className={cn("rounded-xl border p-2 text-left transition-colors", theme === t ? "border-accent ring-2 ring-accent/15" : "border-line hover:bg-[#fafbfc]")}>
                    <div className={cn("h-14 rounded-lg border border-line", t === "Dark" ? "bg-[#17191c]" : t === "System" ? "bg-gradient-to-r from-white to-[#17191c]" : "bg-[#f7f8fa]")} />
                    <p className="mt-2 px-1 text-[12.5px] font-medium">{t}</p>
                  </button>
                ))}
              </div>
              <div className="mt-5 max-w-xs"><Field label="Density"><Select value={density} onChange={setDensity} options={["Comfortable", "Compact"]} className="w-full" /></Field></div>
              <div className="mt-2"><ToggleRow title="Reduce motion" sub="Minimise animations across the interface." /><ToggleRow title="Show sidebar labels by default" sub="Keep the sidebar expanded on large screens." on /></div>
            </Section>
          )}
          {sec === "profile" && (
            <Section title="Profile" sub="Your personal account details.">
              <div className="mb-5 flex items-center gap-4"><Avatar name="Rashad Mammadov" size={64} /><div><Button size="sm"><Camera className="size-3.5 text-muted" />Change photo</Button></div></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="First name"><Input defaultValue="Rashad" /></Field>
                <Field label="Last name"><Input defaultValue="Mammadov" /></Field>
                <Field label="Email"><Input defaultValue="r.mammadov@aurelia.az" /></Field>
                <Field label="Phone"><Input defaultValue="+994 50 311 22 05" /></Field>
                <Field label="Role"><Input defaultValue="Medical Director" disabled /></Field>
                <Field label="Two-factor authentication" hint="Authenticator app enabled."><Select value="Enabled" onChange={() => {}} options={["Enabled", "Disabled"]} className="w-full" /></Field>
              </div>
            </Section>
          )}
        </div>
      </div>
    </>
  );
}
