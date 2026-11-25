import { notFound } from "next/navigation";
import { StaffProfile } from "@/components/management/staff-profile";
import { staff } from "@/data/mock-data";

export function generateStaticParams() {
  return staff.map((s) => ({ id: s.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const member = staff.find((s) => s.id === id);
  if (!member) notFound();
  return <StaffProfile member={member} />;
}
