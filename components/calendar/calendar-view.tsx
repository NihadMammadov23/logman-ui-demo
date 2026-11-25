"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button, Segmented, Select, Card, Avatar } from "@/components/ui/primitives";
import { PageHeader, StatusBadge } from "@/components/shared/page";
import { AppointmentDrawer } from "@/components/shared/appointment-drawer";
import { useShell } from "@/components/layout/shell-context";
import { TODAY } from "@/lib/constants";
import { addDays, addMonths, monthGrid, parse, toMin, weekStart } from "@/lib/dates";
import { appointments, branches, doctors, endTime, fmtDate, patientById, doctorById, serviceById, services, type Appointment, type Service } from "@/data/mock-data";
import { cn } from "@/lib/utils";

type View = "day" | "week" | "month" | "agenda";
const NOW = "11:20";
const START_H = 8, END_H = 19, HOUR_PX = 68;

const catStyle: Record<Service["category"], { bg: string; bar: string; text: string }> = {
  Dental: { bg: "#E8F1EC", bar: "#315F52", text: "#24473D" },
  Dermatology: { bg: "#E9EEF3", bar: "#5B7A94", text: "#2F475A" },
  Aesthetic: { bg: "#F3EDE4", bar: "#B08A5B", text: "#5E4727" },
  Laser: { bg: "#EEEBF2", bar: "#7E7596", text: "#463F5C" },
  Diagnostics: { bg: "#EEF0F2", bar: "#8A9199", text: "#434950" },
};

function layout(list: Appointment[]) {
  const sorted = [...list].sort((a, b) => toMin(a.start) - toMin(b.start));
  const lanes: number[] = [];
  const res = sorted.map((a) => {
    const s = toMin(a.start), e = s + a.duration;
    let lane = lanes.findIndex((end) => end <= s);
    if (lane === -1) { lane = lanes.length; lanes.push(e); } else lanes[lane] = e;
    return { a, lane };
  });
  // lane count per overlap cluster (simple: total lanes within cluster)
  return res.map((r) => {
    const s = toMin(r.a.start), e = s + r.a.duration;
    const overlapping = res.filter((o) => toMin(o.a.start) < e && toMin(o.a.start) + o.a.duration > s);
    return { ...r, count: Math.max(...overlapping.map((o) => o.lane)) + 1 };
  });
}

function ApptBlock({ a, onOpen, compactOnly }: { a: Appointment; onOpen: (a: Appointment) => void; compactOnly?: boolean }) {
  const svc = serviceById(a.serviceId);
  const st = catStyle[svc.category];
  const muted = a.status === "Cancelled" || a.status === "No-show";
  return (
    <button
      onClick={() => onOpen(a)}
      className={cn("h-full w-full overflow-hidden rounded-md border-l-[3px] px-2 py-1 text-left text-[11.5px] leading-tight transition-shadow hover:shadow-md", muted && "opacity-55")}
      style={{ background: st.bg, borderLeftColor: st.bar, color: st.text }}
    >
      {compactOnly ? (
        <>
          <span className="num block truncate font-semibold">{a.start}</span>
          <span className="block truncate">{patientById(a.patientId).name.split(" ")[0]}</span>
        </>
      ) : (
        <span className="num block truncate font-semibold">{a.start} · {patientById(a.patientId).name}</span>
      )}
      {!compactOnly && a.duration >= 45 && <span className="mt-0.5 block truncate opacity-80">{svc.name}</span>}
      {!compactOnly && a.duration >= 60 && <span className="mt-0.5 block truncate opacity-70">{doctorById(a.doctorId).name}</span>}
    </button>
  );
}

function TimeGrid({ days, columns, onOpen, getList }: { days?: string[]; columns: { key: string; label: React.ReactNode; sub?: React.ReactNode; today?: boolean }[]; onOpen: (a: Appointment) => void; getList: (key: string) => Appointment[] }) {
  const hours = Array.from({ length: END_H - START_H }, (_, i) => START_H + i);
  void days;
  const nowTop = ((toMin(NOW) - START_H * 60) / 60) * HOUR_PX;
  return (
    <div className="scroll-thin max-h-[calc(100vh-290px)] min-h-[520px] overflow-auto rounded-b-xl">
      <div style={{ minWidth: 56 + columns.length * 132 }}>
        <div className="sticky top-0 z-10 flex border-b border-line bg-white/90 backdrop-blur">
          <div className="w-14 shrink-0" />
          {columns.map((c) => (
            <div key={c.key} className={cn("flex-1 border-l border-line px-2 py-2.5 text-center", c.today && "bg-accent-soft/30")}>
              <div className="text-[12.5px] font-medium">{c.label}</div>
              {c.sub && <div className="text-[11.5px] text-muted">{c.sub}</div>}
            </div>
          ))}
        </div>
        <div className="relative flex" style={{ height: hours.length * HOUR_PX }}>
          <div className="w-14 shrink-0">
            {hours.map((h) => (
              <div key={h} className="num relative text-right text-[11px] text-[#a3a9b0]" style={{ height: HOUR_PX }}>
                <span className="absolute right-2 top-1">{String(h).padStart(2, "0")}:00</span>
              </div>
            ))}
          </div>
          {columns.map((c) => (
            <div key={c.key} className={cn("relative flex-1 border-l border-line", c.today && "bg-accent-soft/15")}>
              {hours.map((h) => <div key={h} className="border-b border-line/70" style={{ height: HOUR_PX }} />)}
              {c.today && (
                <div className="pointer-events-none absolute inset-x-0 z-[5] flex items-center" style={{ top: nowTop }}>
                  <span className="-ml-1 size-2 rounded-full bg-danger" />
                  <span className="h-px flex-1 bg-danger" />
                </div>
              )}
              {layout(getList(c.key)).map(({ a, lane, count }) => (
                <div
                  key={a.id}
                  className="absolute p-px"
                  style={{
                    top: ((toMin(a.start) - START_H * 60) / 60) * HOUR_PX,
                    height: (a.duration / 60) * HOUR_PX - 2,
                    left: `${(lane / count) * 100}%`,
                    width: `${100 / count}%`,
                  }}
                >
                  <ApptBlock a={a} onOpen={onOpen} compactOnly={count > 1} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MonthView({ date, list, onOpen, onPickDay }: { date: string; list: Appointment[]; onOpen: (a: Appointment) => void; onPickDay: (d: string) => void }) {
  const grid = monthGrid(date);
  const month = parse(date).getUTCMonth();
  return (
    <div>
      <div className="grid grid-cols-7 border-b border-line bg-[#fafbfc] text-center text-[11.5px] font-medium uppercase tracking-wide text-muted">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="py-2">{d}</div>)}
      </div>
      <div className="grid grid-cols-7">
        {grid.map((d) => {
          const items = list.filter((a) => a.date === d);
          const inMonth = parse(d).getUTCMonth() === month;
          return (
            <div key={d} className={cn("min-h-[64px] border-b border-r border-line p-1.5 md:min-h-[112px]", !inMonth && "bg-[#fafbfc]/70", "[&:nth-child(7n)]:border-r-0")}>
              <button onClick={() => onPickDay(d)} className={cn("num mb-1 flex size-6 items-center justify-center rounded-full text-[12px] hover:bg-black/5", d === TODAY ? "bg-accent font-semibold text-white hover:bg-accent" : inMonth ? "text-ink" : "text-[#b4bac1]")}>
                {parse(d).getUTCDate()}
              </button>
              <div className="hidden space-y-0.5 md:block">
                {items.slice(0, 3).map((a) => {
                  const st = catStyle[serviceById(a.serviceId).category];
                  return (
                    <button key={a.id} onClick={() => onOpen(a)} className="flex w-full items-center gap-1 truncate rounded px-1.5 py-0.5 text-left text-[11px]" style={{ background: st.bg, color: st.text }}>
                      <span className="num font-semibold">{a.start}</span>
                      <span className="truncate">{patientById(a.patientId).name.split(" ")[0]}</span>
                    </button>
                  );
                })}
                {items.length > 3 && <button onClick={() => onPickDay(d)} className="px-1.5 text-[11px] font-medium text-muted hover:text-ink">+{items.length - 3} more</button>}
              </div>
              <div className="flex flex-wrap gap-0.5 md:hidden">
                {items.slice(0, 6).map((a) => <span key={a.id} className="size-1.5 rounded-full" style={{ background: catStyle[serviceById(a.serviceId).category].bar }} />)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AgendaView({ dates, list, onOpen }: { dates: string[]; list: Appointment[]; onOpen: (a: Appointment) => void }) {
  const days = dates.filter((d) => list.some((a) => a.date === d));
  if (!days.length) return <p className="py-16 text-center text-[13px] text-muted">No appointments in this period.</p>;
  return (
    <div className="divide-y divide-line">
      {days.map((d) => (
        <div key={d} className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:gap-6 sm:px-5">
          <div className="w-28 shrink-0">
            <p className={cn("text-[13px] font-semibold", d === TODAY && "text-accent")}>{fmtDate(d, { weekday: "long" })}</p>
            <p className="num text-[12px] text-muted">{fmtDate(d, { day: "numeric", month: "short" })}{d === TODAY && " · Today"}</p>
          </div>
          <ul className="flex-1 space-y-1.5">
            {list.filter((a) => a.date === d).map((a) => {
              const svc = serviceById(a.serviceId);
              return (
                <li key={a.id}>
                  <button onClick={() => onOpen(a)} className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-line bg-white px-3 py-2.5 text-left transition-colors hover:bg-[#fafbfc]">
                    <span className="h-8 w-[3px] rounded-full" style={{ background: catStyle[svc.category].bar }} />
                    <span className="num w-[86px] text-[12.5px] text-muted">{a.start}–{endTime(a.start, a.duration)}</span>
                    <span className="flex min-w-[150px] flex-1 items-center gap-2 text-[13px] font-medium"><Avatar name={patientById(a.patientId).name} size={24} />{patientById(a.patientId).name}</span>
                    <span className="min-w-[140px] flex-1 text-[12.5px] text-muted">{svc.name}</span>
                    <span className="hidden text-[12.5px] text-muted lg:block">{doctorById(a.doctorId).name}</span>
                    <StatusBadge status={a.status} />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function CalendarView() {
  const { setNewAppt, branch: globalBranch } = useShell();
  const [view, setView] = React.useState<View>("week");
  const [date, setDate] = React.useState(TODAY);
  const [doctor, setDoctor] = React.useState("All doctors");
  const [branch, setBranch] = React.useState("All branches");
  const [service, setService] = React.useState("All services");
  const [open, setOpen] = React.useState<Appointment | null>(null);

  React.useEffect(() => {
    setBranch(globalBranch === "all" ? "All branches" : branches.find((b) => b.id === globalBranch)!.name);
  }, [globalBranch]);

  const filtered = React.useMemo(
    () =>
      appointments.filter((a) => {
        if (doctor !== "All doctors" && doctorById(a.doctorId).name !== doctor) return false;
        if (branch !== "All branches" && branches.find((b) => b.id === a.branchId)?.name !== branch) return false;
        if (service !== "All services" && serviceById(a.serviceId).name !== service) return false;
        return true;
      }),
    [doctor, branch, service]
  );

  const step = (dir: 1 | -1) => setDate((d) => (view === "day" ? addDays(d, dir) : view === "month" ? addMonths(d, dir) : addDays(d, dir * 7)));
  const ws = weekStart(date);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(ws, i));
  const title =
    view === "day" ? fmtDate(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : view === "month" ? fmtDate(date, { month: "long", year: "numeric" })
    : `${fmtDate(weekDays[0])} – ${fmtDate(weekDays[6], { day: "numeric", month: "short", year: "numeric" })}`;

  const activeDocs = doctors.filter((d) => doctor === "All doctors" || d.name === doctor);
  const agendaDates = view === "month" ? monthGrid(date).filter((d) => parse(d).getUTCMonth() === parse(date).getUTCMonth()) : view === "day" ? [date] : weekDays;

  return (
    <>
      <PageHeader
        title="Calendar"
        sub="Schedule across doctors, rooms and branches"
        actions={<Button variant="primary" onClick={() => setNewAppt(true)}><Plus className="size-3.5" />New appointment</Button>}
      />
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-line p-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={() => setDate(TODAY)}>Today</Button>
            <div className="flex items-center">
              <Button size="sm" variant="ghost" onClick={() => step(-1)} aria-label="Previous" className="!px-1.5"><ChevronLeft className="size-4" /></Button>
              <Button size="sm" variant="ghost" onClick={() => step(1)} aria-label="Next" className="!px-1.5"><ChevronRight className="size-4" /></Button>
            </div>
            <h2 className="num ml-1 text-[14.5px] font-semibold tracking-tight">{title}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={doctor} onChange={setDoctor} options={["All doctors", ...doctors.map((d) => d.name)]} className="!h-8 text-[12.5px]" />
            <Select value={branch} onChange={setBranch} options={["All branches", ...branches.map((b) => b.name)]} className="!h-8 text-[12.5px]" />
            <Select value={service} onChange={setService} options={["All services", ...services.map((s) => s.name)]} className="!h-8 max-w-[190px] text-[12.5px]" />
            <Segmented value={view} onChange={setView} options={[{ id: "day", label: "Day" }, { id: "week", label: "Week" }, { id: "month", label: "Month" }, { id: "agenda", label: "Agenda" }]} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-line bg-[#fafbfc] px-4 py-2">
          {(Object.keys(catStyle) as Service["category"][]).map((c) => (
            <span key={c} className="flex items-center gap-1.5 text-[11.5px] text-muted"><span className="size-2 rounded-sm" style={{ background: catStyle[c].bar }} />{c}</span>
          ))}
        </div>

        {view === "day" && (
          <>
            <div className="hidden md:block">
              <TimeGrid
                columns={activeDocs.map((d) => ({ key: d.id, label: d.name, sub: d.specialization.split("·")[0], today: false }))}
                getList={(k) => filtered.filter((a) => a.date === date && a.doctorId === k)}
                onOpen={setOpen}
              />
            </div>
            <div className="md:hidden"><AgendaView dates={[date]} list={filtered} onOpen={setOpen} /></div>
          </>
        )}
        {view === "week" && (
          <>
            <div className="hidden md:block">
              <TimeGrid
                columns={weekDays.map((d) => ({ key: d, label: fmtDate(d, { weekday: "short" }), sub: <span className={cn("num", d === TODAY && "font-semibold text-accent")}>{parse(d).getUTCDate()}</span>, today: d === TODAY }))}
                getList={(k) => filtered.filter((a) => a.date === k)}
                onOpen={setOpen}
              />
            </div>
            <div className="md:hidden"><AgendaView dates={weekDays} list={filtered} onOpen={setOpen} /></div>
          </>
        )}
        {view === "month" && <MonthView date={date} list={filtered} onOpen={setOpen} onPickDay={(d) => { setDate(d); setView("day"); }} />}
        {view === "agenda" && <AgendaView dates={view === "agenda" ? Array.from({ length: 14 }, (_, i) => addDays(date, i)) : agendaDates} list={filtered} onOpen={setOpen} />}
      </Card>
      <AppointmentDrawer appt={open} onClose={() => setOpen(null)} />
    </>
  );
}
