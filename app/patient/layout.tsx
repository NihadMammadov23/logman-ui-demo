import { PortalShell } from "@/components/portal/portal-shell";

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return <PortalShell>{children}</PortalShell>;
}
