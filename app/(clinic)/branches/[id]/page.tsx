import { notFound } from "next/navigation";
import { BranchDetail } from "@/components/management/branch-detail";
import { branches } from "@/data/mock-data";

export function generateStaticParams() {
  return branches.map((b) => ({ id: b.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const branch = branches.find((b) => b.id === id);
  if (!branch) notFound();
  return <BranchDetail branch={branch} />;
}
