import { TODAY } from "@/lib/constants";

/* ---------- Seeded RNG for stable SSR/CSR output ---------- */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ---------- Branches ---------- */
export type Branch = {
  id: string; name: string; address: string; district: string; phone: string; email: string;
  employees: number; patients: number; revenue: number; status: "Open" | "Closed today" | "Renovation";
  manager: string; hours: string; rooms: number;
};
export const branches: Branch[] = [
  { id: "b1", name: "Nizami Flagship", address: "28 Nizami Street, Sabail", district: "Sabail", phone: "+994 12 498 20 20", email: "nizami@aurelia.az", employees: 24, patients: 742, revenue: 28640, status: "Open", manager: "Zaur Nasirov", hours: "Mon–Sat · 09:00–19:00", rooms: 11 },
  { id: "b2", name: "Port Baku", address: "151 Neftchilar Avenue, Port Baku Residence", district: "Neftchilar", phone: "+994 12 505 31 31", email: "portbaku@aurelia.az", employees: 14, patients: 391, revenue: 14210, status: "Open", manager: "Aytan Mustafayeva", hours: "Mon–Sat · 10:00–20:00", rooms: 7 },
  { id: "b3", name: "Yasamal Dental", address: "12 Hasan Aliyev Street, Yasamal", district: "Yasamal", phone: "+994 12 565 44 44", email: "yasamal@aurelia.az", employees: 9, patients: 151, revenue: 5400, status: "Renovation", manager: "Farid Jafarov", hours: "Reopens 24 Nov", rooms: 5 },
];

/* ---------- Staff ---------- */
export type Staff = {
  id: string; name: string; role: "Doctor" | "Receptionist" | "Nurse" | "Administrator" | "Accountant";
  specialization: string; branchId: string; hours: string; status: "Active" | "On leave" | "Off today";
  phone: string; email: string; since: string; patients: number; rating: number; revenue: number; experience: string;
};
export const staff: Staff[] = [
  { id: "s1", name: "Dr. Rashad Mammadov", role: "Doctor", specialization: "Dermatology · Medical Director", branchId: "b1", hours: "Mon–Fri · 09:00–17:00", status: "Active", phone: "+994 50 311 22 05", email: "r.mammadov@aurelia.az", since: "Mar 2019", patients: 412, rating: 4.9, revenue: 14820, experience: "16 yrs" },
  { id: "s2", name: "Dr. Aysel Hasanova", role: "Doctor", specialization: "Aesthetic Medicine", branchId: "b1", hours: "Mon–Sat · 10:00–18:00", status: "Active", phone: "+994 55 740 18 63", email: "a.hasanova@aurelia.az", since: "Jun 2020", patients: 358, rating: 4.9, revenue: 13280, experience: "11 yrs" },
  { id: "s3", name: "Dr. Kamran Aliyev", role: "Doctor", specialization: "Dental Implantology", branchId: "b1", hours: "Tue–Sat · 09:00–17:00", status: "Active", phone: "+994 70 288 94 17", email: "k.aliyev@aurelia.az", since: "Jan 2021", patients: 276, rating: 4.8, revenue: 11940, experience: "14 yrs" },
  { id: "s4", name: "Dr. Nigar Guliyeva", role: "Doctor", specialization: "Orthodontics", branchId: "b2", hours: "Mon–Fri · 10:00–18:00", status: "Active", phone: "+994 51 604 37 72", email: "n.guliyeva@aurelia.az", since: "Sep 2021", patients: 241, rating: 4.8, revenue: 8630, experience: "9 yrs" },
  { id: "s5", name: "Dr. Sabina Ismayilova", role: "Doctor", specialization: "Cosmetic Dentistry", branchId: "b2", hours: "Mon–Sat · 11:00–19:00", status: "On leave", phone: "+994 55 913 40 28", email: "s.ismayilova@aurelia.az", since: "Feb 2022", patients: 198, rating: 4.7, revenue: 6120, experience: "8 yrs" },
  { id: "s6", name: "Dr. Elvin Rzayev", role: "Doctor", specialization: "Cosmetology & Laser", branchId: "b1", hours: "Wed–Sun · 10:00–18:00", status: "Off today", phone: "+994 50 472 85 31", email: "e.rzayev@aurelia.az", since: "Aug 2022", patients: 164, rating: 4.7, revenue: 5360, experience: "7 yrs" },
  { id: "s7", name: "Gunel Baghirova", role: "Receptionist", specialization: "Front desk", branchId: "b1", hours: "Mon–Sat · 08:30–17:30", status: "Active", phone: "+994 55 201 76 44", email: "g.baghirova@aurelia.az", since: "May 2021", patients: 0, rating: 0, revenue: 0, experience: "5 yrs" },
  { id: "s8", name: "Murad Hajiyev", role: "Receptionist", specialization: "Front desk", branchId: "b2", hours: "Mon–Sat · 09:30–18:30", status: "Active", phone: "+994 70 553 19 08", email: "m.hajiyev@aurelia.az", since: "Nov 2022", patients: 0, rating: 0, revenue: 0, experience: "3 yrs" },
  { id: "s9", name: "Lala Abbasova", role: "Nurse", specialization: "Procedural nursing", branchId: "b1", hours: "Mon–Fri · 09:00–17:00", status: "Active", phone: "+994 51 827 63 90", email: "l.abbasova@aurelia.az", since: "Apr 2020", patients: 0, rating: 0, revenue: 0, experience: "10 yrs" },
  { id: "s10", name: "Tural Karimov", role: "Accountant", specialization: "Finance & payroll", branchId: "b1", hours: "Mon–Fri · 09:00–18:00", status: "Active", phone: "+994 55 340 71 26", email: "t.karimov@aurelia.az", since: "Jan 2020", patients: 0, rating: 0, revenue: 0, experience: "8 yrs" },
  { id: "s11", name: "Zaur Nasirov", role: "Administrator", specialization: "Clinic operations", branchId: "b1", hours: "Mon–Fri · 09:00–18:00", status: "Active", phone: "+994 50 119 52 83", email: "z.nasirov@aurelia.az", since: "Oct 2019", patients: 0, rating: 0, revenue: 0, experience: "12 yrs" },
  { id: "s12", name: "Aytan Mustafayeva", role: "Administrator", specialization: "Branch operations", branchId: "b2", hours: "Mon–Sat · 09:30–18:30", status: "Active", phone: "+994 70 664 08 15", email: "a.mustafayeva@aurelia.az", since: "Mar 2022", patients: 0, rating: 0, revenue: 0, experience: "6 yrs" },
];
export const doctors = staff.filter((s) => s.role === "Doctor");

/* ---------- Services ---------- */
export type Service = {
  id: string; name: string; category: "Dental" | "Dermatology" | "Aesthetic" | "Laser" | "Diagnostics";
  description: string; duration: number; price: number; doctorId: string; status: "Active" | "Inactive";
  bookings: number;
};
export const services: Service[] = [
  { id: "v1", name: "Dental Implant (Straumann)", category: "Dental", description: "Single-tooth titanium implant with placement and healing abutment.", duration: 90, price: 1450, doctorId: "s3", status: "Active", bookings: 38 },
  { id: "v2", name: "Professional Teeth Whitening", category: "Dental", description: "In-office whitening, up to eight shades lighter.", duration: 60, price: 320, doctorId: "s5", status: "Active", bookings: 74 },
  { id: "v3", name: "Ultrasonic Scaling & Polish", category: "Dental", description: "Plaque and tartar removal followed by air-flow polishing.", duration: 45, price: 90, doctorId: "s4", status: "Active", bookings: 126 },
  { id: "v4", name: "Invisalign Consultation", category: "Dental", description: "3D scan, treatment simulation and plan.", duration: 45, price: 60, doctorId: "s4", status: "Active", bookings: 52 },
  { id: "v5", name: "Porcelain Veneer (per tooth)", category: "Dental", description: "Custom e.max veneer, includes preparation and fitting.", duration: 90, price: 680, doctorId: "s5", status: "Active", bookings: 29 },
  { id: "v6", name: "Dermatology Consultation", category: "Dermatology", description: "Full skin assessment with dermatoscopy and written plan.", duration: 30, price: 80, doctorId: "s1", status: "Active", bookings: 168 },
  { id: "v7", name: "Mole Mapping & Screening", category: "Dermatology", description: "Digital dermatoscopic mapping of all pigmented lesions.", duration: 45, price: 150, doctorId: "s1", status: "Active", bookings: 61 },
  { id: "v8", name: "Acne Scar Treatment", category: "Dermatology", description: "Microneedling with PRP, three-session protocol priced per session.", duration: 60, price: 240, doctorId: "s1", status: "Active", bookings: 47 },
  { id: "v9", name: "Botulinum Toxin (3 zones)", category: "Aesthetic", description: "Forehead, glabella and crow's feet treatment.", duration: 30, price: 420, doctorId: "s2", status: "Active", bookings: 112 },
  { id: "v10", name: "Dermal Filler (1 ml)", category: "Aesthetic", description: "Hyaluronic acid filler for lips, cheeks or jawline.", duration: 45, price: 560, doctorId: "s2", status: "Active", bookings: 96 },
  { id: "v11", name: "PRP Facial Rejuvenation", category: "Aesthetic", description: "Platelet-rich plasma with microneedling for skin quality.", duration: 60, price: 280, doctorId: "s2", status: "Active", bookings: 71 },
  { id: "v12", name: "Hydrafacial Signature", category: "Aesthetic", description: "Cleansing, exfoliation, extraction and serum infusion.", duration: 45, price: 160, doctorId: "s6", status: "Active", bookings: 143 },
  { id: "v13", name: "Laser Hair Removal (Full Legs)", category: "Laser", description: "Diode laser, single session.", duration: 60, price: 130, doctorId: "s6", status: "Active", bookings: 189 },
  { id: "v14", name: "Fractional CO₂ Laser", category: "Laser", description: "Resurfacing for texture, scars and fine lines.", duration: 60, price: 390, doctorId: "s6", status: "Inactive", bookings: 18 },
  { id: "v15", name: "Allergy Panel (Skin Prick)", category: "Diagnostics", description: "Standard panel of 40 allergens with report.", duration: 45, price: 110, doctorId: "s1", status: "Active", bookings: 33 },
];

/* ---------- Patients ---------- */
export type Patient = {
  id: string; name: string; phone: string; email: string; dob: string; gender: "Female" | "Male";
  lastVisit: string; visits: number; spending: number; balance: number; status: "Active" | "New" | "Inactive";
  doctorId: string; since: string; city: string; blood: string; allergies: string;
};
const P = (id: string, name: string, phone: string, dob: string, gender: Patient["gender"], lastVisit: string, visits: number, spending: number, balance: number, status: Patient["status"], doctorId: string, since: string, blood: string, allergies: string): Patient => ({
  id, name, phone, email: name.toLowerCase().replace(/[^a-z ]/g, "").replace(/ /g, ".") + "@mail.az", dob, gender, lastVisit, visits, spending, balance, status, doctorId, since, city: "Baku", blood, allergies,
});
export const patients: Patient[] = [
  P("p1", "Leyla Huseynova", "+994 50 214 38 76", "1990-04-12", "Female", "2026-11-09", 18, 4860, 0, "Active", "s2", "Feb 2022", "A+", "None known"),
  P("p2", "Orkhan Babayev", "+994 55 392 10 47", "1985-09-03", "Male", "2026-11-09", 9, 3120, 240, "Active", "s3", "Jun 2023", "O+", "Penicillin"),
  P("p3", "Nigar Aliyeva", "+994 70 481 22 59", "1996-01-27", "Female", "2026-11-08", 6, 1740, 0, "Active", "s1", "Mar 2024", "B+", "None known"),
  P("p4", "Elchin Rustamov", "+994 51 637 08 14", "1979-12-15", "Male", "2026-11-07", 14, 6280, 0, "Active", "s3", "Aug 2021", "A−", "Latex"),
  P("p5", "Fidan Jabbarova", "+994 50 756 43 92", "1993-06-30", "Female", "2026-11-09", 11, 2970, 420, "Active", "s2", "May 2023", "O−", "None known"),
  P("p6", "Samir Gasimov", "+994 55 148 76 31", "1988-02-08", "Male", "2026-11-06", 4, 980, 0, "Active", "s1", "Jan 2025", "AB+", "None known"),
  P("p7", "Aynur Mirzayeva", "+994 70 925 61 08", "2000-08-19", "Female", "2026-11-09", 2, 640, 0, "New", "s6", "Oct 2026", "A+", "Nickel"),
  P("p8", "Tahir Hajiyev", "+994 50 837 25 40", "1972-05-22", "Male", "2026-10-28", 21, 9450, 1250, "Active", "s3", "Nov 2020", "B+", "None known"),
  P("p9", "Sevinj Karimova", "+994 55 063 92 17", "1991-10-05", "Female", "2026-11-05", 8, 2280, 0, "Active", "s2", "Sep 2023", "A+", "Sulfa drugs"),
  P("p10", "Murad Ismayilov", "+994 51 274 56 83", "1983-03-14", "Male", "2026-10-30", 5, 1560, 0, "Active", "s4", "Apr 2024", "O+", "None known"),
  P("p11", "Gunay Safarova", "+994 70 618 34 25", "1998-11-11", "Female", "2026-11-09", 1, 160, 0, "New", "s6", "Nov 2026", "B−", "None known"),
  P("p12", "Rauf Mehdiyev", "+994 50 492 07 61", "1967-07-09", "Male", "2026-09-14", 12, 5320, 680, "Inactive", "s3", "Dec 2020", "A+", "Aspirin"),
  P("p13", "Kamala Aslanova", "+994 55 781 29 04", "1994-02-21", "Female", "2026-11-04", 7, 2410, 0, "Active", "s2", "Jul 2023", "O+", "None known"),
  P("p14", "Vusal Namazov", "+994 70 306 85 72", "1989-09-28", "Male", "2026-11-02", 3, 870, 0, "Active", "s1", "Jun 2025", "A+", "None known"),
  P("p15", "Arzu Guliyeva", "+994 51 549 13 66", "2002-12-03", "Female", "2026-11-09", 2, 520, 130, "New", "s4", "Oct 2026", "AB−", "None known"),
  P("p16", "Ilgar Tagiyev", "+994 55 920 47 38", "1975-04-17", "Male", "2026-10-19", 16, 7210, 0, "Active", "s3", "Mar 2021", "O+", "Ibuprofen"),
  P("p17", "Zarifa Bagirova", "+994 50 183 60 92", "1986-06-06", "Female", "2026-11-03", 10, 3640, 0, "Active", "s2", "Jan 2023", "B+", "None known"),
  P("p18", "Anar Qasimov", "+994 70 745 18 20", "1992-01-13", "Male", "2026-08-22", 3, 720, 90, "Inactive", "s1", "Feb 2025", "A+", "None known"),
  P("p19", "Mehriban Ahmadova", "+994 55 267 94 51", "1995-05-25", "Female", "2026-11-08", 9, 3380, 0, "Active", "s6", "Aug 2023", "O+", "None known"),
  P("p20", "Javid Rahimov", "+994 51 830 72 46", "1981-08-31", "Male", "2026-10-26", 6, 2050, 0, "Active", "s4", "Nov 2024", "A−", "None known"),
  P("p21", "Emma Wilson", "+994 55 410 66 29", "1990-03-09", "Female", "2026-11-05", 5, 1890, 0, "Active", "s2", "Jan 2025", "A+", "None known"),
  P("p22", "Daniel Schmidt", "+994 50 901 37 15", "1984-10-24", "Male", "2026-10-31", 4, 2740, 0, "Active", "s3", "Mar 2025", "B+", "None known"),
  P("p23", "Ayla Demir", "+994 70 354 81 07", "1997-07-16", "Female", "2026-11-06", 3, 920, 0, "Active", "s5", "May 2025", "O+", "None known"),
  P("p24", "Rustam Valiyev", "+994 51 072 59 83", "1977-02-02", "Male", "2026-10-21", 8, 3890, 310, "Active", "s3", "Oct 2022", "AB+", "None known"),
];

/* ---------- Appointments ---------- */
export type ApptStatus = "Completed" | "Confirmed" | "Pending" | "In progress" | "Cancelled" | "No-show";
export type Appointment = {
  id: string; patientId: string; doctorId: string; serviceId: string; branchId: string;
  date: string; start: string; duration: number; price: number; status: ApptStatus; room: string; notes: string;
};

const SLOTS = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];
const NOTE_POOL = ["First visit — bring previous reports.", "Patient prefers morning follow-ups.", "Reminder SMS sent.", "Pre-visit questionnaire completed.", "Requests Azerbaijani-speaking nurse.", "Follow-up from previous procedure."];

function genAppointments(): Appointment[] {
  const r = rng(2026);
  const out: Appointment[] = [];
  let n = 1;
  const dates: string[] = [];
  for (let d = 1; d <= 30; d++) {
    const dt = new Date(Date.UTC(2026, 10, d));
    if (dt.getUTCDay() === 0) continue;
    dates.push(`2026-11-${String(d).padStart(2, "0")}`);
  }
  const activeDocs = doctors.filter((d) => d.status !== "On leave");
  for (const date of dates) {
    for (const doc of activeDocs) {
      const dow = new Date(date + "T00:00:00Z").getUTCDay();
      if (doc.id === "s1" && dow === 6) continue;
      if (doc.id === "s6" && (dow === 1 || dow === 2)) continue;
      if (doc.id === "s3" && dow === 1) continue;
      const docServices = services.filter((s) => s.doctorId === doc.id && s.status === "Active");
      if (!docServices.length) continue;
      const SLOT_SETS: Record<string, number[]> = { s1: [0, 1, 3, 4], s2: [1, 2, 4, 5], s3: [0, 2, 3, 5], s4: [0, 1, 2, 4], s6: [1, 3, 4, 5] };
      SLOTS.forEach((start, si) => {
        if (!(SLOT_SETS[doc.id] ?? [0, 1, 2, 3, 4, 5]).includes(si)) return;
        if (r() > 0.68) return;
        const svc = docServices[Math.floor(r() * docServices.length)];
        const pat = patients[Math.floor(r() * patients.length)];
        let status: ApptStatus;
        const roll = r();
        if (date < TODAY) status = roll < 0.82 ? "Completed" : roll < 0.93 ? "Cancelled" : "No-show";
        else if (date === TODAY) {
          const h = parseInt(start.slice(0, 2), 10);
          status = h < 12 ? (roll < 0.9 ? "Completed" : "No-show") : h < 14 ? "In progress" : roll < 0.75 ? "Confirmed" : "Pending";
        } else status = roll < 0.7 ? "Confirmed" : roll < 0.95 ? "Pending" : "Cancelled";
        out.push({
          id: `A-${2400 + n++}`, patientId: pat.id, doctorId: doc.id, serviceId: svc.id, branchId: doc.branchId,
          date, start, duration: svc.duration, price: svc.price, status,
          room: `Room ${1 + Math.floor(r() * 6)}`, notes: NOTE_POOL[Math.floor(r() * NOTE_POOL.length)],
        });
      });
    }
  }
  return out.sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
}
export const appointments: Appointment[] = genAppointments();

/* ---------- lookups ---------- */
export const patientById = (id: string) => patients.find((p) => p.id === id)!;
export const doctorById = (id: string) => staff.find((s) => s.id === id)!;
export const serviceById = (id: string) => services.find((s) => s.id === id)!;
export const branchById = (id: string) => branches.find((b) => b.id === id)!;

export const endTime = (start: string, dur: number) => {
  const [h, m] = start.split(":").map(Number);
  const t = h * 60 + m + dur;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};

export const fmtDate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }) =>
  new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z"));

/* ---------- Finance ---------- */
export type Transaction = {
  id: string; date: string; description: string; party: string; category: string;
  method: "Card" | "Cash" | "Bank transfer" | "Insurance"; amount: number; type: "Income" | "Expense"; status: "Completed" | "Pending" | "Refunded" | "Failed";
};
function genTransactions(): Transaction[] {
  const r = rng(77);
  const out: Transaction[] = [];
  const methods: Transaction["method"][] = ["Card", "Card", "Card", "Cash", "Bank transfer", "Insurance"];
  appointments
    .filter((a) => a.status === "Completed" && a.date <= TODAY)
    .slice(-60)
    .forEach((a, i) => {
      out.push({
        id: `TX-${58210 + i}`, date: a.date, description: serviceById(a.serviceId).name, party: patientById(a.patientId).name,
        category: serviceById(a.serviceId).category, method: methods[Math.floor(r() * methods.length)], amount: a.price,
        type: "Income", status: r() > 0.94 ? "Pending" : "Completed",
      });
    });
  const vendors: [string, string, string, number][] = [
    ["Monthly rent — Nizami", "Caspian Real Estate", "Rent", 6800],
    ["Salaries — October", "Payroll", "Salaries", 21400],
    ["Botulinum toxin stock", "MedLine Distribution", "Medical supplies", 3150],
    ["Dental consumables", "DentPro Baku", "Medical supplies", 1280],
    ["Diode laser service", "Lumenis Azerbaijan", "Equipment", 2400],
    ["Instagram campaign", "Brandwise Agency", "Marketing", 1100],
    ["Electricity & water", "Azerishiq / Azersu", "Utilities", 640],
    ["Cleaning services", "CleanPro LLC", "Other", 520],
  ];
  vendors.forEach(([d, v, c, a], i) => {
    out.push({ id: `TX-${58300 + i}`, date: `2026-11-0${(i % 7) + 1}`, description: d, party: v, category: c, method: "Bank transfer", amount: -a, type: "Expense", status: "Completed" });
  });
  return out.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}
export const transactions: Transaction[] = genTransactions();

export type Invoice = { id: string; patientId: string; issued: string; due: string; amount: number; status: "Paid" | "Pending" | "Overdue"; items: { name: string; qty: number; price: number }[] };
export const invoices: Invoice[] = (() => {
  const r = rng(404);
  const base = appointments.filter((a) => a.date <= TODAY && (a.status === "Completed")).slice(-28);
  return base.map((a, i) => {
    const svc = serviceById(a.serviceId);
    const items = [{ name: svc.name, qty: 1, price: svc.price }];
    if (r() > 0.6) items.push({ name: "Consultation fee", qty: 1, price: 40 });
    const amount = items.reduce((s, x) => s + x.price * x.qty, 0);
    const issued = a.date;
    const dueD = new Date(issued + "T00:00:00Z"); dueD.setUTCDate(dueD.getUTCDate() + 14);
    const due = dueD.toISOString().slice(0, 10);
    const status: Invoice["status"] = due < TODAY ? (r() > 0.45 ? "Overdue" : "Paid") : r() > 0.5 ? "Paid" : "Pending";
    return { id: `INV-${3190 + i}`, patientId: a.patientId, issued, due, amount, status, items };
  }).reverse();
})();

/* ---------- Expenses ---------- */
export const expenseCategories = [
  { name: "Salaries", amount: 21400, color: "#315F52" },
  { name: "Rent", amount: 6800, color: "#5F8C7C" },
  { name: "Medical supplies", amount: 4430, color: "#8DB3A4" },
  { name: "Equipment", amount: 2400, color: "#B9D2C6" },
  { name: "Marketing", amount: 1100, color: "#C7CCD2" },
  { name: "Utilities", amount: 640, color: "#DADEE3" },
  { name: "Other", amount: 520, color: "#E8EBEE" },
];
export const expenses = transactions.filter((t) => t.type === "Expense");

/* ---------- Chart series ---------- */
export const revenueDaily = Array.from({ length: 30 }, (_, i) => {
  const r = rng(9 + i);
  const base = 1300 + Math.sin(i / 3) * 260 + i * 12;
  return { label: String(i + 1), current: Math.round(base + r() * 420), previous: Math.round(base * 0.88 + r() * 380) };
});
export const revenueWeekly = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"].map((label, i) => ({
  label, current: Math.round(8200 + i * 410 + Math.sin(i) * 700), previous: Math.round(7600 + i * 330 + Math.cos(i) * 600),
}));
export const revenueMonthly = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((label, i) => ({
  label, current: Math.round(32800 + i * 1350 + Math.sin(i / 1.6) * 2200), previous: Math.round(29400 + i * 1050 + Math.cos(i / 1.4) * 1800),
}));

export const apptStats = [
  { name: "Completed", value: 276, color: "#315F52" },
  { name: "Upcoming", value: 38, color: "#8DB3A4" },
  { name: "Cancelled", value: 19, color: "#C7CCD2" },
  { name: "No-show", value: 9, color: "#D99A38" },
];

export const revenueByService = [
  { name: "Dental implants", value: 14200 },
  { name: "Botulinum toxin", value: 9860 },
  { name: "Dermal fillers", value: 7340 },
  { name: "Laser treatments", value: 6120 },
  { name: "Dermatology", value: 5210 },
  { name: "Hydrafacial", value: 3180 },
  { name: "Orthodontics", value: 2340 },
];

export const patientGrowth = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((label, i) => ({
  label, new: [52, 61, 58, 72, 79, 86][i], returning: [188, 204, 219, 236, 251, 268][i],
}));

export const financeMonthly = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((label, i) => {
  const rev = [38200, 41500, 39800, 44600, 46900, 48250][i];
  const exp = [26100, 27400, 27900, 29800, 31200, 32890][i];
  return { label, revenue: rev, expenses: exp, net: rev - exp };
});

export const cashFlow = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((label, i) => ({
  label, inflow: [38200, 41500, 39800, 44600, 46900, 48250][i], outflow: -[26100, 27400, 27900, 29800, 31200, 32890][i],
}));

export const revenueByDoctor = doctors.map((d) => ({ name: d.name.replace("Dr. ", ""), value: d.revenue })).sort((a, b) => b.value - a.value);

export const paymentMethods = [
  { name: "Card", value: 58, color: "#315F52" },
  { name: "Cash", value: 21, color: "#8DB3A4" },
  { name: "Bank transfer", value: 13, color: "#B9D2C6" },
  { name: "Insurance", value: 8, color: "#C7CCD2" },
];

export const expenseTrend = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((label, i) => ({ label, total: [26100, 27400, 27900, 29800, 31200, 32890][i] }));

/* ---------- Notifications ---------- */
export type Notif = { id: string; kind: "Appointments" | "Payments" | "Patients" | "System"; title: string; body: string; time: string; unread: boolean };
export const notifications: Notif[] = [
  { id: "n1", kind: "Appointments", title: "Appointment cancelled", body: "Fidan Jabbarova cancelled her 15:30 Dermal Filler session with Dr. Hasanova.", time: "12 min ago", unread: true },
  { id: "n2", kind: "Payments", title: "Payment received", body: "₼1,450 received from Elchin Rustamov for Dental Implant (card ending 4821).", time: "38 min ago", unread: true },
  { id: "n3", kind: "Patients", title: "New patient registered", body: "Arzu Guliyeva completed online registration for Orthodontics consultation.", time: "1 h ago", unread: true },
  { id: "n4", kind: "Payments", title: "Invoice overdue", body: "INV-3194 for Tahir Hajiyev (₼1,250) is 9 days past due.", time: "2 h ago", unread: true },
  { id: "n5", kind: "Appointments", title: "Schedule conflict resolved", body: "Dr. Aliyev's 14:00 slot was moved to 15:30 after room reassignment.", time: "3 h ago", unread: false },
  { id: "n6", kind: "System", title: "Nightly backup completed", body: "All branch data backed up successfully at 03:00.", time: "Today, 03:00", unread: false },
  { id: "n7", kind: "Patients", title: "Lab results uploaded", body: "Allergy panel results for Aynur Mirzayeva are ready for review.", time: "Yesterday", unread: false },
  { id: "n8", kind: "System", title: "Yasamal branch update", body: "Renovation scheduled to complete on 24 November. Bookings are paused until then.", time: "Yesterday", unread: false },
  { id: "n9", kind: "Payments", title: "Supplier payment due", body: "MedLine Distribution invoice ₼3,150 is due in 3 days.", time: "2 days ago", unread: false },
  { id: "n10", kind: "Appointments", title: "5 appointments need confirmation", body: "Tomorrow's pending appointments have not been confirmed by patients.", time: "2 days ago", unread: false },
];

/* ---------- Patient portal (logged in as Leyla Huseynova) ---------- */
export const portalPatient = patients[0];

/* ---------- Medical records ---------- */
export const medicalNotes = [
  { date: "2026-11-09", doctor: "Dr. Aysel Hasanova", title: "Botulinum toxin — follow-up", body: "Good response in forehead and glabellar areas. No asymmetry. Next review in 3 months; touch-up not required." },
  { date: "2026-08-12", doctor: "Dr. Aysel Hasanova", title: "Botulinum toxin — 3 zones", body: "42 units administered across forehead, glabella and lateral canthal lines. No adverse reaction recorded." },
  { date: "2026-05-04", doctor: "Dr. Rashad Mammadov", title: "Dermatology consultation", body: "Mild dryness and sensitivity on cheeks. Recommended ceramide barrier cream and SPF 50 daily." },
  { date: "2026-02-18", doctor: "Dr. Aysel Hasanova", title: "PRP facial rejuvenation", body: "Session 2 of 3 completed. Skin tone and texture improving. Patient tolerated procedure well." },
];
