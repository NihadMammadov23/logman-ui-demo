"use client";

import { ShellProvider, useShell } from "@/components/layout/shell-context";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { NewAppointmentModal, AddPatientModal } from "@/components/shared/global-modals";
import { cn } from "@/lib/utils";

function Frame({ children }: { children: React.ReactNode }) {
  const { collapsed, newAppt, setNewAppt, newPatient, setNewPatient } = useShell();
  return (
    <div className="min-h-screen bg-bg">
      <Sidebar />
      <Topbar />
      <main className={cn("pt-14 transition-[padding] duration-200", collapsed ? "lg:pl-[68px]" : "lg:pl-[248px]")}>
        <div className="mx-auto max-w-[1520px] px-4 py-6 lg:px-8">{children}</div>
      </main>
      <NewAppointmentModal open={newAppt} onClose={() => setNewAppt(false)} />
      <AddPatientModal open={newPatient} onClose={() => setNewPatient(false)} />
    </div>
  );
}

export default function ClinicLayout({ children }: { children: React.ReactNode }) {
  return (
    <ShellProvider>
      <Frame>{children}</Frame>
    </ShellProvider>
  );
}
