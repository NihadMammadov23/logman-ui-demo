import {
  LayoutDashboard, CalendarDays, CalendarCheck, Users, UserCog, Stethoscope, Building2,
  Wallet, ArrowLeftRight, Receipt, FileText, Bell, BarChart3, Settings, HeartPulse, ClipboardList, CreditCard, UserRound,
  type LucideIcon,
} from "lucide-react";

export const TODAY = "2026-11-09";
export const CLINIC_NAME = "Aurelia Medical & Aesthetic Clinic";

export type NavItem = { label: string; href: string; icon: LucideIcon; badge?: string };
export type NavGroup = { label: string; items: NavItem[] };

export const NAV: NavGroup[] = [
  {
    label: "Main",
    items: [
      { label: "Overview", href: "/overview", icon: LayoutDashboard },
      { label: "Calendar", href: "/calendar", icon: CalendarDays },
      { label: "Appointments", href: "/appointments", icon: CalendarCheck },
      { label: "Patients", href: "/patients", icon: Users },
    ],
  },
  {
    label: "Management",
    items: [
      { label: "Staff", href: "/staff", icon: UserCog },
      { label: "Services", href: "/services", icon: Stethoscope },
      { label: "Branches", href: "/branches", icon: Building2 },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "Financial Overview", href: "/finance", icon: Wallet },
      { label: "Transactions", href: "/transactions", icon: ArrowLeftRight },
      { label: "Expenses", href: "/expenses", icon: Receipt },
      { label: "Invoices", href: "/invoices", icon: FileText },
    ],
  },
  {
    label: "Other",
    items: [
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "4" },
      { label: "Reports", href: "/reports", icon: BarChart3 },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export const PORTAL_NAV: NavItem[] = [
  { label: "Dashboard", href: "/patient/dashboard", icon: HeartPulse },
  { label: "My Appointments", href: "/patient/appointments", icon: CalendarCheck },
  { label: "Medical History", href: "/patient/medical-history", icon: ClipboardList },
  { label: "Payments", href: "/patient/payments", icon: CreditCard },
  { label: "My Profile", href: "/patient/profile", icon: UserRound },
];

export const ROUTE_TITLES: Record<string, string> = {
  overview: "Overview", calendar: "Calendar", appointments: "Appointments", patients: "Patients",
  staff: "Staff", services: "Services", branches: "Branches", finance: "Financial Overview",
  transactions: "Transactions", expenses: "Expenses", invoices: "Invoices", notifications: "Notifications",
  reports: "Reports", settings: "Settings",
};

/* Chart palette — restrained, green-led with neutrals */
export const CHART = {
  primary: "#315F52",
  soft: "#8DB3A4",
  pale: "#DDEBE4",
  grey: "#B9BFC7",
  ink: "#17191C",
  warn: "#D99A38",
  danger: "#D65C5C",
  grid: "#EEF0F3",
};
