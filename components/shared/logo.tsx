import { cn } from "@/lib/utils";

/* Logman mark — traced from logo-1.png */
export const LOGO_PATHS = {
  body: "M0 222A222 222 0 0 1 222 0H409A19 19 0 0 1 428 19V582A16 16 0 0 0 444 598H926A20 20 0 0 1 946 618V731A225 225 0 0 1 721 956H222A222 222 0 0 1 0 734Z",
  leaf: "M513 296A136 136 0 0 1 649 160H837A20 20 0 0 1 857 180V368A136 136 0 0 1 721 504H533A20 20 0 0 1 513 484Z",
};

export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="-5 0 956 956" fill="#0077FC" className={className} aria-hidden>
      <path d={LOGO_PATHS.body} />
      <path d={LOGO_PATHS.leaf} />
    </svg>
  );
}

export function Logo({ collapsed, className }: { collapsed?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      {!collapsed && <span className="text-[15px] font-semibold tracking-[0.14em] text-ink">LOGMAN</span>}
    </div>
  );
}
