"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Phone, Plus, Users, UserRound, Wallet } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/shared/page";
import { azn } from "@/lib/utils";
import { branches, type Branch } from "@/data/mock-data";

export const branchTone = (s: Branch["status"]) => (s === "Open" ? "success" : s === "Renovation" ? "warning" : "neutral") as "success" | "warning" | "neutral";

export function BranchesPage() {
  return (
    <>
      <PageHeader title="Branches" sub="Manage locations, teams and performance" actions={<Button variant="primary"><Plus className="size-3.5" />Add branch</Button>} />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {branches.map((b) => (
          <Link key={b.id} href={`/branches/${b.id}`} className="group">
            <Card className="h-full p-5 transition-shadow group-hover:shadow-[0_6px_20px_-8px_rgba(23,25,28,.15)]">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[15px] font-semibold tracking-tight">{b.name}</h3>
                  <p className="mt-1 flex items-start gap-1.5 text-[12.5px] text-muted"><MapPin className="mt-0.5 size-3.5 shrink-0" />{b.address}</p>
                </div>
                <Badge tone={branchTone(b.status)}>{b.status}</Badge>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-[#4a5058]"><Phone className="size-3.5 text-muted" />{b.phone}</p>
              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
                <div><p className="flex items-center gap-1 text-[11.5px] text-muted"><UserRound className="size-3" />Staff</p><p className="num mt-0.5 text-[16px] font-semibold">{b.employees}</p></div>
                <div><p className="flex items-center gap-1 text-[11.5px] text-muted"><Users className="size-3" />Patients</p><p className="num mt-0.5 text-[16px] font-semibold">{b.patients}</p></div>
                <div><p className="flex items-center gap-1 text-[11.5px] text-muted"><Wallet className="size-3" />Revenue</p><p className="num mt-0.5 text-[16px] font-semibold">{azn(b.revenue)}</p></div>
              </div>
              <p className="mt-4 flex items-center gap-1 text-[12.5px] font-medium text-accent">View branch <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" /></p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
