"use client"

import type { DailyData } from "@/lib/zip-weather-data"
import { formatDay, formatFullDay, formatSunTime, getWeatherEmoji } from "@/lib/zip-weather-data"

interface DailyForecastProps {
  dailyData: DailyData[]
}

function precipIcon(sum: number | null, prob: number | null) {
  if ((sum ?? 0) > 0 || (prob ?? 0) > 20) {
    return (
      <span className="text-[10px] font-medium text-blue-300">
        {(sum ?? 0) > 0 ? `${(sum ?? 0).toFixed(1)}mm` : ""} {Math.round(prob ?? 0)}%
      </span>
    )
  }
  return null
}

export function DailyForecast({ dailyData }: DailyForecastProps) {
  return (
    <div className="rounded-2xl bg-slate-800/50 p-4 backdrop-blur-sm">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
        7-Day Forecast
      </h2>

      <div className="space-y-2">
        {dailyData.map((day, index) => {
          const maxTemp = day.temperature_2m_max ?? 0
          const minTemp = day.temperature_2m_min ?? 0
          const precipSum = day.precipitation_sum ?? 0
          const precipProb = day.precipitation_probability_max ?? 0
          const windMax = day.wind_speed_10m_max
          const uvMax = day.uv_index_max
          const isToday = index === 0

          // approximate WMO code from precip for icon
          const syntheticCode =
            precipSum > 5 || precipProb > 70 ? 63 :
            precipProb > 40 ? 80 :
            precipProb > 20 ? 3 : 1

          return (
            <div
              key={index}
              className={`rounded-xl p-3 transition-all ${
                isToday ? "bg-teal-500/20 ring-1 ring-teal-500/30" : "bg-slate-700/30"
              }`}
            >
              {/* Row 1: day + icon + temps */}
              <div className="flex items-center justify-between">
                <div className="flex min-w-[70px] flex-col">
                  <span className="text-sm font-semibold text-white">
                    {isToday ? "Today" : formatDay(day.time)}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {formatFullDay(day.time).split(",")[0]}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xl">{getWeatherEmoji(syntheticCode)}</span>
                  {precipIcon(precipSum, precipProb)}
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-base font-bold text-white">{Math.round(maxTemp)}°</span>
                  <span className="text-sm text-slate-400">{Math.round(minTemp)}°</span>
                </div>
              </div>

              {/* Row 2: extra stats */}
              <div className="mt-2 flex flex-wrap gap-3 text-[10px] text-slate-400">
                {windMax !== null && (
                  <span>💨 {Math.round(windMax)} km/h max</span>
                )}
                {uvMax !== null && (
                  <span>☀️ UV {Math.round(uvMax)}</span>
                )}
                {day.sunrise && (
                  <span>🌅 {formatSunTime(day.sunrise)}</span>
                )}
                {day.sunset && (
                  <span>🌇 {formatSunTime(day.sunset)}</span>
                )}
                {day.rain_sum !== null && day.rain_sum > 0 && (
                  <span>🌧 Rain {day.rain_sum.toFixed(1)}mm</span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
