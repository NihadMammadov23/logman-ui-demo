import { notFound } from "next/navigation";
import { PatientProfile } from "@/components/patients/patient-profile";
import { patients } from "@/data/mock-data";

export function generateStaticParams() {
  return patients.map((p) => ({ id: p.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const patient = patients.find((p) => p.id === id);
  if (!patient) notFound();
  return <PatientProfile patient={patient} />;
}
