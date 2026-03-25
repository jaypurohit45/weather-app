"use client"

import { WeatherDashboard } from "@/components/weather/weather-dashboard"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="sticky top-0 z-50 bg-slate-900/80 px-4 py-3 backdrop-blur-lg">
        <div className="mx-auto max-w-md">
          <h1 className="text-center text-sm font-semibold tracking-wide text-slate-200">
            Rabhada Weather
          </h1>
        </div>
      </div>
      
      <div className="mx-auto max-w-md px-4 pb-24 pt-4">
        <WeatherDashboard />
      </div>
    </main>
  )
}
