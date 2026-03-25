"use client"

export function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-64 rounded-3xl bg-slate-700/50" />
      <div className="h-36 rounded-2xl bg-slate-700/50" />
      <div className="h-40 rounded-2xl bg-slate-700/50" />
      <div className="h-[420px] rounded-2xl bg-slate-700/50" />
      <div className="h-96 rounded-2xl bg-slate-700/50" />
    </div>
  )
}
