"use client";

import * as React from "react";
import { X, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn, initials } from "@/lib/utils";

/* ---------- Button ---------- */
type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
};
export const Button = React.forwardRef<HTMLButtonElement, BtnProps>(
  ({ className, variant = "secondary", size = "md", ...p }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 disabled:opacity-50",
        size === "sm" ? "h-8 px-3 text-[12.5px]" : "h-9 px-4 text-[13px]",
        variant === "primary" && "bg-accent text-white shadow-[0_6px_16px_-6px_rgba(0,119,252,.6)] hover:bg-accent-hover",
        variant === "secondary" && "border border-white/80 bg-white/70 text-ink shadow-[0_2px_8px_-2px_rgba(30,50,90,.1)] backdrop-blur hover:bg-white",
        variant === "ghost" && "text-muted hover:bg-white/60 hover:text-ink",
        variant === "danger" && "border border-white/80 bg-white/70 text-danger backdrop-blur hover:bg-red-50",
        className
      )}
      {...p}
    />
  )
);
Button.displayName = "Button";

/* ---------- Card ---------- */
export function Card({ className, children, ...p }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("glass-card rounded-3xl", className)} {...p}>
      {children}
    </div>
  );
}
export function CardHeader({ title, sub, right, className }: { title: string; sub?: string; right?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-start justify-between gap-3 px-6 pt-5", className)}>
      <div>
        <h3 className="text-[15px] font-semibold tracking-tight text-ink">{title}</h3>
        {sub && <p className="mt-0.5 text-[12px] text-muted">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

/* ---------- Badge ---------- */
const tones = {
  success: "bg-[#0077fc]/10 text-[#005fcc] ring-[#0077fc]/15",
  warning: "bg-[#d99a38]/12 text-[#9a6a17] ring-[#d99a38]/20",
  danger: "bg-[#d65c5c]/10 text-[#b84444] ring-[#d65c5c]/15",
  neutral: "bg-black/[0.04] text-[#5c636b] ring-black/5",
  accent: "bg-accent-soft text-accent ring-accent/10",
} as const;
export type Tone = keyof typeof tones;
export function Badge({ tone = "neutral", children, dot = true, className }: { tone?: Tone; children: React.ReactNode; dot?: boolean; className?: string }) {
  const dotColor = { success: "bg-success", warning: "bg-warning", danger: "bg-danger", neutral: "bg-[#a0a6ad]", accent: "bg-accent" }[tone];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11.5px] font-medium ring-1 ring-inset", tones[tone], className)}>
      {dot && <span className={cn("size-1.5 rounded-full", dotColor)} />}
      {children}
    </span>
  );
}

/* ---------- Avatar ---------- */
const avatarBg = ["#E4EEE9", "#EAE8F0", "#F1E9E1", "#E3EAF0", "#EFE5E8", "#E8EDDF"];
const avatarFg = ["#0077FC", "#5B5675", "#8A5F3A", "#41607A", "#80465A", "#3D5A80"];
export function Avatar({ name, size = 32, className }: { name: string; size?: number; className?: string }) {
  const i = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % avatarBg.length;
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full font-medium", className)}
      style={{ width: size, height: size, background: avatarBg[i], color: avatarFg[i], fontSize: size * 0.36 }}
    >
      {initials(name)}
    </span>
  );
}

/* ---------- Tabs ---------- */
export function Tabs<T extends string>({ tabs, value, onChange, className }: { tabs: { id: T; label: string; count?: number }[]; value: T; onChange: (v: T) => void; className?: string }) {
  return (
    <div className={cn("scroll-thin flex items-center gap-1 overflow-x-auto pb-1", className)}>
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={cn("relative flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors", value === t.id ? "text-accent" : "text-muted hover:text-ink")}
        >
          {value === t.id && <motion.span layoutId={`tab-${tabs[0].id}`} className="absolute inset-0 rounded-full border border-white/80 bg-white/75 shadow-[0_2px_10px_-3px_rgba(30,50,90,.15)]" transition={{ type: "spring", damping: 30, stiffness: 380 }} />}
          <span className="relative">{t.label}</span>
          {t.count !== undefined && <span className="num relative rounded-full bg-black/[0.05] px-1.5 text-[11px] text-muted">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function Segmented<T extends string>({ options, value, onChange, className }: { options: { id: T; label: string }[]; value: T; onChange: (v: T) => void; className?: string }) {
  return (
    <div className={cn("inline-flex rounded-full border border-white/70 bg-white/40 p-0.5", className)}>
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={cn("rounded-full px-3 py-1 text-[12.5px] font-medium transition-all", value === o.id ? "bg-white text-accent shadow-[0_2px_6px_-2px_rgba(30,50,90,.15)]" : "text-muted hover:text-ink")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- Inputs ---------- */
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...p }, ref) => (
  <input ref={ref} className={cn("h-9 w-full rounded-xl border border-white/80 bg-white/70 px-3 text-[13px] text-ink shadow-[0_1px_3px_rgba(30,50,90,.06)] backdrop-blur placeholder:text-[#a3a9b0] focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/10", className)} {...p} />
));
Input.displayName = "Input";

export function SearchInput({ value, onChange, placeholder = "Search…", className }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="pl-8" />
    </div>
  );
}

export function Select({ value, onChange, options, className }: { value: string; onChange: (v: string) => void; options: string[]; className?: string }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={cn("h-9 rounded-xl border border-white/80 bg-white/70 px-2.5 pr-7 text-[13px] text-ink shadow-[0_1px_3px_rgba(30,50,90,.06)] backdrop-blur focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/10", className)}>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}

export function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-medium text-[#4a5058]">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11.5px] text-muted">{hint}</span>}
    </label>
  );
}

export function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={cn("relative h-5 w-9 shrink-0 rounded-full transition-colors", checked ? "bg-accent" : "bg-[#d9dce1]")}>
      <span className={cn("absolute top-0.5 size-4 rounded-full bg-white shadow transition-all", checked ? "left-[18px]" : "left-0.5")} />
    </button>
  );
}

/* ---------- Overlay: Drawer & Modal ---------- */
export function Drawer({ open, onClose, title, sub, children, footer, width = 460 }: { open: boolean; onClose: () => void; title: string; sub?: string; children: React.ReactNode; footer?: React.ReactNode; width?: number }) {
  React.useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-[#17191c]/20 backdrop-blur-[2px]" onClick={onClose} />
          <motion.aside
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 32, stiffness: 340 }}
            style={{ maxWidth: width }}
            className="glass fixed inset-y-2 right-2 z-50 flex w-[calc(100%-1rem)] flex-col rounded-3xl"
          >
            <header className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
                {sub && <p className="mt-0.5 text-[12px] text-muted">{sub}</p>}
              </div>
              <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close" className="-mr-1.5 !px-1.5">
                <X className="size-4" />
              </Button>
            </header>
            <div className="scroll-thin flex-1 overflow-y-auto px-5 py-4">{children}</div>
            {footer && <footer className="flex items-center justify-end gap-2 border-t border-line px-5 py-3">{footer}</footer>}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function Modal({ open, onClose, title, sub, children, footer, width = 560 }: { open: boolean; onClose: () => void; title: string; sub?: string; children: React.ReactNode; footer?: React.ReactNode; width?: number }) {
  React.useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#17191c]/25 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            style={{ maxWidth: width }}
            className="glass relative flex max-h-[90vh] w-full flex-col rounded-3xl"
          >
            <header className="flex items-start justify-between px-6 pt-5">
              <div>
                <h2 className="text-[16px] font-semibold tracking-tight">{title}</h2>
                {sub && <p className="mt-0.5 text-[12.5px] text-muted">{sub}</p>}
              </div>
              <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close" className="-mr-2 !px-1.5">
                <X className="size-4" />
              </Button>
            </header>
            <div className="scroll-thin flex-1 overflow-y-auto px-6 py-5">{children}</div>
            {footer && <footer className="flex items-center justify-end gap-2 border-t border-line px-6 py-3.5">{footer}</footer>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Dropdown (glass popover) ---------- */
export function Popover({ trigger, children, align = "right", width = 260 }: { trigger: (o: { open: boolean; toggle: () => void }) => React.ReactNode; children: (close: () => void) => React.ReactNode; align?: "left" | "right"; width?: number }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open]);
  return (
    <div ref={ref} className="relative">
      {trigger({ open, toggle: () => setOpen((o) => !o) })}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            style={{ width }}
            className={cn("glass absolute top-full z-50 mt-2 rounded-2xl p-1.5", align === "right" ? "right-0" : "left-0")}
          >
            {children(() => setOpen(false))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MenuItem({ icon, children, onClick, active, danger }: { icon?: React.ReactNode; children: React.ReactNode; onClick?: () => void; active?: boolean; danger?: boolean }) {
  return (
    <button onClick={onClick} className={cn("flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] transition-colors hover:bg-black/[0.04]", active && "bg-accent-soft/60", danger ? "text-danger" : "text-ink")}>
      {icon && <span className="text-muted">{icon}</span>}
      <span className="flex-1">{children}</span>
    </button>
  );
}

/* ---------- Pagination ---------- */
export function Pagination({ page, pages, total, perPage, onChange }: { page: number; pages: number; total: number; perPage: number; onChange: (p: number) => void }) {
  const from = total === 0 ? 0 : (page - 1) * perPage + 1;
  const to = Math.min(page * perPage, total);
  return (
    <div className="flex items-center justify-between border-t border-line px-4 py-3 text-[12.5px] text-muted">
      <span className="num">
        {from}–{to} of {total}
      </span>
      <div className="flex items-center gap-1">
        <Button size="sm" variant="secondary" disabled={page <= 1} onClick={() => onChange(page - 1)} className="!px-1.5">
          <ChevronLeft className="size-4" />
        </Button>
        <span className="num px-2">
          {page} / {Math.max(pages, 1)}
        </span>
        <Button size="sm" variant="secondary" disabled={page >= pages} onClick={() => onChange(page + 1)} className="!px-1.5">
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

/* ---------- Table ---------- */
export const Table = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("scroll-thin overflow-x-auto", className)}>
    <table className="w-full min-w-[720px] border-collapse text-left text-[13px]">{children}</table>
  </div>
);
export const Th = ({ children, className }: { children?: React.ReactNode; className?: string }) => (
  <th className={cn("whitespace-nowrap border-b border-line px-4 py-3 text-[12px] font-medium text-muted", className)}>{children}</th>
);
export const Td = ({ children, className, ...p }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
  <td className={cn("whitespace-nowrap border-b border-line px-4 py-3 text-ink", className)} {...p}>{children}</td>
);
export const Tr = ({ children, onClick, className }: { children: React.ReactNode; onClick?: () => void; className?: string }) => (
  <tr onClick={onClick} className={cn("transition-colors hover:bg-white/50 [&:last-child>td]:border-b-0", onClick && "cursor-pointer", className)}>{children}</tr>
);

/* ---------- Detail row ---------- */
export function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line py-2.5 text-[13px] last:border-b-0">
      <span className="text-muted">{label}</span>
      <span className="text-right font-medium text-ink">{children}</span>
    </div>
  );
}
