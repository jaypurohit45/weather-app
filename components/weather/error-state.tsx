"use client"

import { AlertTriangle, RefreshCw } from "lucide-react"

interface ErrorStateProps {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl bg-slate-800/50 p-8 text-center">
      <AlertTriangle className="mb-4 h-12 w-12 text-amber-400" />
      <h2 className="mb-2 text-lg font-semibold text-white">Unable to Load Weather Data</h2>
      <p className="mb-6 text-sm text-slate-400">{message}</p>
      <button
        onClick={onRetry}
        className="flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 font-medium text-white transition-all hover:bg-teal-600 active:scale-95"
      >
        <RefreshCw className="h-4 w-4" />
        Try Again
      </button>
    </div>
  )
}
