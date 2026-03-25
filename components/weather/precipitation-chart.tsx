"use client"

import { useState } from "react"
import {
  Area,
  AreaChart,
  Bar,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts"
import type { HourlyData } from "@/lib/zip-weather-data"
import { formatTime, formatFullDay } from "@/lib/zip-weather-data"

interface PrecipitationChartProps {
  hourlyData: HourlyData[]
}

type DayRange = "1" | "3" | "7"

function groupByDay(data: HourlyData[]): { label: string; hours: HourlyData[] }[] {
  const map = new Map<string, HourlyData[]>()
  for (const h of data) {
    const day = h.time.split("T")[0]
    if (!map.has(day)) map.set(day, [])
    map.get(day)!.push(h)
  }
  return Array.from(map.entries()).map(([key, hours]) => ({
    label: formatFullDay(key + "T00:00"),
    hours,
  }))
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-slate-600 bg-slate-800 p-3 text-xs shadow-xl">
      <p className="mb-1.5 font-semibold text-slate-200">{label}</p>
      {payload.map((p: { name: string; value: number; color: string }, i: number) => (
        <div key={i} className="flex justify-between gap-4" style={{ color: p.color }}>
          <span className="capitalize">{p.name}</span>
          <span className="font-medium">
            {p.name === "probability" ? `${Math.round(p.value)}%` : `${p.value.toFixed(2)}mm`}
          </span>
        </div>
      ))}
    </div>
  )
}

function DayPrecipChart({ hours, label }: { hours: HourlyData[]; label: string }) {
  const data = hours.map((h) => ({
    time: formatTime(h.time),
    precipitation: h.precipitation ?? 0,
    rain: h.rain ?? 0,
    showers: h.showers ?? 0,
    probability: h.precipitation_probability ?? 0,
  }))

  const totalPrecip = hours.reduce((s, h) => s + (h.precipitation ?? 0), 0)
  const maxProb = Math.max(...hours.map((h) => h.precipitation_probability ?? 0))

  return (
    <div className="rounded-xl bg-slate-700/30 p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-200">{label}</span>
        <div className="flex items-center gap-3 text-[10px] text-slate-400">
          {totalPrecip > 0 && (
            <span className="text-blue-300 font-medium">{totalPrecip.toFixed(1)}mm total</span>
          )}
          <span>Max prob {Math.round(maxProb)}%</span>
        </div>
      </div>

      <div className="h-[130px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id={`rainGrad-${label}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id={`showerGrad-${label}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34d399" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#34d399" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 9 }}
              interval={3}
            />
            <YAxis
              yAxisId="mm"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 9 }}
              tickFormatter={(v) => `${v}`}
            />
            <YAxis
              yAxisId="pct"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 9 }}
              tickFormatter={(v) => `${v}%`}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* Probability as area on secondary axis */}
            <Area
              yAxisId="pct"
              type="monotone"
              dataKey="probability"
              stroke="#a78bfa"
              strokeWidth={1}
              strokeDasharray="3 3"
              fill="#a78bfa"
              fillOpacity={0.08}
              name="probability"
            />

            {/* Rain */}
            <Area
              yAxisId="mm"
              type="monotone"
              dataKey="rain"
              stroke="#60a5fa"
              strokeWidth={2}
              fill={`url(#rainGrad-${label})`}
              name="rain"
            />

            {/* Showers */}
            <Area
              yAxisId="mm"
              type="monotone"
              dataKey="showers"
              stroke="#34d399"
              strokeWidth={1.5}
              fill={`url(#showerGrad-${label})`}
              name="showers"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function PrecipitationChart({ hourlyData }: PrecipitationChartProps) {
  const [range, setRange] = useState<DayRange>("3")

  const hoursToShow = range === "1" ? 24 : range === "3" ? 72 : 168
  const sliced = hourlyData.slice(0, hoursToShow)
  const days = groupByDay(sliced)

  const rangeOpts: { label: string; value: DayRange }[] = [
    { label: "Today", value: "1" },
    { label: "3 Days", value: "3" },
    { label: "7 Days", value: "7" },
  ]

  return (
    <div className="rounded-2xl bg-slate-800/50 p-4 backdrop-blur-sm">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Hourly Precipitation
          </h2>
          <p className="mt-0.5 text-[10px] text-slate-500">
            Rain · Showers · Probability — per day breakdown
          </p>
        </div>

        {/* Range toggle */}
        <div className="flex rounded-lg bg-slate-700/60 p-0.5">
          {rangeOpts.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setRange(opt.value)}
              className={`rounded-md px-2.5 py-1 text-[10px] font-medium transition-all ${
                range === opt.value
                  ? "bg-teal-500 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mb-4 flex gap-4 text-[10px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-3 rounded-sm bg-blue-400" />
          Rain (mm)
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-3 rounded-sm bg-emerald-400" />
          Showers (mm)
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-3 rounded-sm bg-violet-400/50" style={{ borderTop: "1px dashed #a78bfa" }} />
          Probability %
        </div>
      </div>

      {/* Per-day charts */}
      <div className="space-y-3">
        {days.map((day) => (
          <DayPrecipChart key={day.label} hours={day.hours} label={day.label} />
        ))}
      </div>
    </div>
  )
}
