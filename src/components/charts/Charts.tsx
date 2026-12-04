import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthBucket, StateStat } from "@/lib/analytics";
import { BRAND, SERIES, STATUS_COLORS } from "@/lib/analytics";
import type { LeadStatus } from "@/types/lead";

const AXIS = { fontSize: 11, fill: "#64748b" };
const GRID = "#eef2f6";

function TooltipBox({ active, payload, label }: { active?: boolean; payload?: { name?: string; value?: number; color?: string; payload?: { fill?: string } }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg">
      {label && <p className="mb-1 font-semibold text-slate-900">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} className="flex items-center gap-2 text-slate-600">
          <span className="h-2 w-2 rounded-sm" style={{ background: p.color ?? p.payload?.fill }} />
          {p.name}: <span className="font-semibold tabular-nums text-slate-900">{p.value}</span>
        </p>
      ))}
    </div>
  );
}

export function Legend({ items }: { items: { label: string; color: string; value?: number | string }[] }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
      {items.map((i) => (
        <span key={i.label} className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: i.color }} />
          {i.label}
          {i.value !== undefined && <span className="font-semibold tabular-nums text-slate-900">{i.value}</span>}
        </span>
      ))}
    </div>
  );
}

/** Leads collected per month (single series). */
export function LeadsByMonthChart({ data, height = 260 }: { data: MonthBucket[]; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }} barCategoryGap="28%">
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={false} interval="preserveStartEnd" />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} allowDecimals={false} />
        <Tooltip content={<TooltipBox />} cursor={{ fill: "#f8fafc" }} />
        <Bar dataKey="collected" name="Leads collected" fill={BRAND} radius={[4, 4, 0, 0]} maxBarSize={28} />
      </BarChart>
    </ResponsiveContainer>
  );
}

/** Leads by state, horizontal bars sorted by count. */
export function LeadsByStateChart({ data, height = 260, limit = 8 }: { data: StateStat[]; height?: number; limit?: number }) {
  const rows = data.slice(0, limit).map((s) => ({ name: s.code, full: s.state, Leads: s.count }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 16, left: -18, bottom: 0 }} barCategoryGap="22%">
        <CartesianGrid horizontal={false} stroke={GRID} />
        <XAxis type="number" tick={AXIS} tickLine={false} axisLine={false} allowDecimals={false} />
        <YAxis type="category" dataKey="name" tick={{ ...AXIS, fontWeight: 600 }} tickLine={false} axisLine={false} width={52} />
        <Tooltip content={<TooltipBox />} cursor={{ fill: "#f8fafc" }} />
        <Bar dataKey="Leads" fill={SERIES[0]} radius={[0, 4, 4, 0]} maxBarSize={18} />
      </BarChart>
    </ResponsiveContainer>
  );
}

/** Lead status distribution as a donut with a legend that carries the counts. */
export function StatusDonut({ data, height = 200 }: { data: { status: LeadStatus; count: number }[]; height?: number }) {
  const total = data.reduce((s, d) => s + d.count, 0);
  const rows = data.filter((d) => d.count > 0).map((d) => ({ name: d.status, value: d.count, fill: STATUS_COLORS[d.status] }));
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row xl:flex-col 2xl:flex-row">
      <div className="relative w-full max-w-[200px]" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={rows} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="92%" paddingAngle={1.5} stroke="#fff" strokeWidth={2} isAnimationActive={false}>
              {rows.map((r) => (
                <Cell key={r.name} fill={r.fill} />
              ))}
            </Pie>
            <Tooltip content={<TooltipBox />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold tabular-nums text-slate-900">{total}</span>
          <span className="text-[11px] text-slate-500">leads</span>
        </div>
      </div>
      <ul className="w-full flex-1 space-y-1.5">
        {data.map((d) => (
          <li key={d.status} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 whitespace-nowrap text-slate-600">
              <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: STATUS_COLORS[d.status] }} />
              {d.status}
            </span>
            <span className="whitespace-nowrap tabular-nums">
              <span className="font-semibold text-slate-900">{d.count}</span>
              <span className="ml-1.5 text-xs text-slate-400">{total ? Math.round((d.count / total) * 100) : 0}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Acquisition trend: leads collected vs. call attempts per month (same unit, one axis). */
export function AcquisitionTrendChart({ data, height = 260 }: { data: MonthBucket[]; height?: number }) {
  return (
    <div>
      <Legend
        items={[
          { label: "Leads collected", color: SERIES[0] },
          { label: "Call attempts", color: SERIES[1] },
        ]}
      />
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="gCollected" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={SERIES[0]} stopOpacity={0.18} />
              <stop offset="100%" stopColor={SERIES[0]} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gContacted" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={SERIES[1]} stopOpacity={0.16} />
              <stop offset="100%" stopColor={SERIES[1]} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={false} interval="preserveStartEnd" />
          <YAxis tick={AXIS} tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip content={<TooltipBox />} />
          <Area type="monotone" dataKey="collected" name="Leads collected" stroke={SERIES[0]} strokeWidth={2} fill="url(#gCollected)" dot={false} activeDot={{ r: 4 }} />
          <Area type="monotone" dataKey="contacted" name="Call attempts" stroke={SERIES[1]} strokeWidth={2} fill="url(#gContacted)" dot={false} activeDot={{ r: 4 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Generic single-series vertical bar chart for small categorical breakdowns. */
export function SimpleBarChart({
  data,
  color = BRAND,
  height = 220,
  name = "Leads",
}: {
  data: { label: string; value: number; color?: string }[];
  color?: string;
  height?: number;
  name?: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }} barCategoryGap="24%">
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={false} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} allowDecimals={false} />
        <Tooltip content={<TooltipBox />} cursor={{ fill: "#f8fafc" }} />
        <Bar dataKey="value" name={name} fill={color} radius={[4, 4, 0, 0]} maxBarSize={40}>
          {data.map((d) => (
            <Cell key={d.label} fill={d.color ?? color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
