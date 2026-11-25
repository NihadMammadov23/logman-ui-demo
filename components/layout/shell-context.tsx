"use client";

import * as React from "react";

type Ctx = {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
  branch: string;
  setBranch: (id: string) => void;
  newAppt: boolean;
  setNewAppt: (v: boolean) => void;
  newPatient: boolean;
  setNewPatient: (v: boolean) => void;
};
const ShellCtx = React.createContext<Ctx | null>(null);

export function ShellProvider({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [branch, setBranch] = React.useState("all");
  const [newAppt, setNewAppt] = React.useState(false);
  const [newPatient, setNewPatient] = React.useState(false);
  const value = { collapsed, setCollapsed, mobileOpen, setMobileOpen, branch, setBranch, newAppt, setNewAppt, newPatient, setNewPatient };
  return <ShellCtx.Provider value={value}>{children}</ShellCtx.Provider>;
}

export function useShell() {
  const c = React.useContext(ShellCtx);
  if (!c) throw new Error("useShell must be used within ShellProvider");
  return c;
}
