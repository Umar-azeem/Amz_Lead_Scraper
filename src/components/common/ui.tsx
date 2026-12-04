import { useEffect, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";
import { FlaskConical, Inbox, X } from "lucide-react";
import type { LeadCategory, LeadStatus, WebsiteStatus } from "@/types/lead";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
const VARIANTS: Record<Variant, string> = {
  primary: "bg-orange-600 text-white shadow-sm hover:bg-orange-700 focus-visible:ring-orange-500/40",
  secondary: "bg-slate-900 text-white shadow-sm hover:bg-slate-800 focus-visible:ring-slate-500/40",
  outline: "border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900 focus-visible:ring-slate-400/30",
  ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-slate-400/30",
  danger: "bg-red-600 text-white shadow-sm hover:bg-red-700 focus-visible:ring-red-500/40",
};

export function buttonStyles(variant: Variant = "outline", size: "sm" | "md" | "icon" = "md", className?: string) {
  return cx(
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-50",
    size === "sm" && "h-8 px-3 text-xs",
    size === "md" && "h-9 px-4 text-sm",
    size === "icon" && "h-8 w-8 text-sm",
    VARIANTS[variant],
    className,
  );
}

export function Button({
  variant = "outline",
  size = "md",
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "sm" | "md" | "icon" }) {
  return (
    <button type="button" {...rest} className={buttonStyles(variant, size, className)}>
      {children}
    </button>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]", className)}>{children}</div>;
}

export function CardHeader({ title, subtitle, action, icon }: { title: string; subtitle?: string; action?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
      <div className="flex min-w-0 items-start gap-3">
        {icon && <div className="mt-0.5 text-slate-400">{icon}</div>}
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

export function Label({ children, htmlFor }: { children: ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium text-slate-600">
      {children}
    </label>
  );
}

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...rest}
      className={cx(
        !/(^|\s)w-/.test(className ?? "") && "w-full",
        "h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-orange-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10 disabled:bg-slate-50",
        className,
      )}
    />
  );
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...rest}
      className={cx(
        !/(^|\s)w-/.test(className ?? "") && "w-full",
        "h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-900 shadow-sm transition focus:border-orange-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10",
        className,
      )}
    >
      {children}
    </select>
  );
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ring-1 ring-inset", className)}>
      {children}
    </span>
  );
}

export function DemoBadge({ compact }: { compact?: boolean }) {
  return (
    <Badge className="bg-violet-50 text-violet-700 ring-violet-200" >
      <FlaskConical className="h-3 w-3" />
      {compact ? "Demo" : "Demo data"}
    </Badge>
  );
}

const CATEGORY_STYLE: Record<LeadCategory, string> = {
  Hot: "bg-red-50 text-red-700 ring-red-200",
  Warm: "bg-amber-50 text-amber-700 ring-amber-200",
  Cold: "bg-sky-50 text-sky-700 ring-sky-200",
};
export function CategoryBadge({ category }: { category: LeadCategory }) {
  return (
    <Badge className={CATEGORY_STYLE[category]}>
      <span className={cx("h-1.5 w-1.5 rounded-full", category === "Hot" ? "bg-red-500" : category === "Warm" ? "bg-amber-500" : "bg-sky-500")} />
      {category}
    </Badge>
  );
}

export const STATUS_STYLE: Record<LeadStatus, string> = {
  New: "bg-slate-100 text-slate-700 ring-slate-200",
  Contacted: "bg-blue-50 text-blue-700 ring-blue-200",
  Interested: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "Follow-up": "bg-orange-50 text-orange-700 ring-orange-200",
  "Not Interested": "bg-zinc-100 text-zinc-500 ring-zinc-200",
  Converted: "bg-green-600 text-white ring-green-600",
};
export function StatusBadge({ status }: { status: LeadStatus }) {
  return <Badge className={STATUS_STYLE[status]}>{status}</Badge>;
}

export function WebsiteBadge({ status }: { status: WebsiteStatus }) {
  const s = status === "Active" ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : status === "Outdated" ? "bg-amber-50 text-amber-700 ring-amber-200" : "bg-red-50 text-red-700 ring-red-200";
  return <Badge className={s}>{status === "None" ? "No website" : status}</Badge>;
}

export function ScoreBar({ score, category, showValue = true }: { score: number; category: LeadCategory; showValue?: boolean }) {
  const color = category === "Hot" ? "bg-red-500" : category === "Warm" ? "bg-amber-500" : "bg-sky-500";
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-100">
        <div className={cx("h-full rounded-full", color)} style={{ width: `${Math.min(100, score)}%` }} />
      </div>
      {showValue && <span className="w-7 text-xs font-semibold tabular-nums text-slate-700">{score}</span>}
    </div>
  );
}

export function EmptyState({ title, description, action, icon }: { title: string; description?: string; action?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">{icon ?? <Inbox className="h-6 w-6" />}</div>
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-slate-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cx("animate-pulse rounded-md bg-slate-200/70", className)} />;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  width = "max-w-md",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" onClick={onClose} />
      <div role="dialog" aria-modal="true" className={cx("relative w-full rounded-2xl bg-white shadow-2xl", width)}>
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="px-5 py-4 text-sm text-slate-600">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  message: ReactNode;
  confirmLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="danger"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {message}
    </Modal>
  );
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-56" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-80 rounded-xl" />
    </div>
  );
}
