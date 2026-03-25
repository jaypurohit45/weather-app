// ─── WMO Weather Code helpers ─────────────────────────────────────────────────

export function getWeatherDescription(code: number | null): string {
  if (code === null) return "Unknown"
  const map: Record<number, string> = {
    0: "Clear Sky", 1: "Mainly Clear", 2: "Partly Cloudy", 3: "Overcast",
    45: "Foggy", 48: "Icy Fog",
    51: "Light Drizzle", 53: "Drizzle", 55: "Heavy Drizzle",
    56: "Freezing Drizzle", 57: "Heavy Freezing Drizzle",
    61: "Light Rain", 63: "Rain", 65: "Heavy Rain",
    66: "Freezing Rain", 67: "Heavy Freezing Rain",
    71: "Light Snow", 73: "Snow", 75: "Heavy Snow",
    77: "Snow Grains",
    80: "Light Showers", 81: "Showers", 82: "Heavy Showers",
    85: "Snow Showers", 86: "Heavy Snow Showers",
    95: "Thunderstorm",
    96: "Thunderstorm w/ Hail", 99: "Thunderstorm w/ Heavy Hail",
  }
  return map[code] ?? `Code ${code}`
}

export function getWeatherEmoji(code: number | null): string {
  if (code === null) return "🌡️"
  if (code === 0) return "☀️"
  if (code <= 2) return "🌤️"
  if (code === 3) return "☁️"
  if (code <= 48) return "🌫️"
  if (code <= 55) return "🌦️"
  if (code <= 67) return "🌧️"
  if (code <= 77) return "❄️"
  if (code <= 82) return "🌧️"
  if (code <= 86) return "🌨️"
  return "⛈️"
}

// ─── Interfaces ───────────────────────────────────────────────────────────────

export interface CurrentData {
  time: string
  temperature_2m: number | null
  relative_humidity_2m: number | null
  apparent_temperature: number | null
  precipitation: number | null
  weather_code: number | null
  cloud_cover: number | null
  wind_speed_10m: number | null
  wind_direction_10m: number | null
}

export interface Minutely15Data {
  time: string
  temperature_2m: number | null
  precipitation: number | null
  precipitation_probability: number | null
  wind_speed_10m: number | null
  relative_humidity_2m: number | null
  weather_code: number | null
}

export interface HourlyData {
  time: string
  temperature_2m: number | null
  apparent_temperature: number | null
  relative_humidity_2m: number | null
  dew_point_2m: number | null
  precipitation_probability: number | null
  precipitation: number | null
  rain: number | null
  showers: number | null
  snowfall: number | null
  weather_code: number | null
  cloud_cover: number | null
  cloud_cover_low: number | null
  cloud_cover_mid: number | null
  cloud_cover_high: number | null
  visibility: number | null
  wind_speed_10m: number | null
  wind_direction_10m: number | null
  wind_gusts_10m: number | null
  uv_index: number | null
  is_day: number | null
}

export interface DailyData {
  time: string
  temperature_2m_max: number | null
  temperature_2m_min: number | null
  precipitation_sum: number | null
  rain_sum: number | null
  precipitation_probability_max: number | null
  wind_speed_10m_max: number | null
  uv_index_max: number | null
  sunrise: string | null
  sunset: string | null
}

// ─── Raw API shapes ───────────────────────────────────────────────────────────

export interface RawWeatherData {
  current?: {
    time: string
    temperature_2m: number | null
    relative_humidity_2m: number | null
    apparent_temperature: number | null
    precipitation: number | null
    weather_code: number | null
    cloud_cover: number | null
    wind_speed_10m: number | null
    wind_direction_10m: number | null
  }
  minutely_15: {
    time: string[]
    temperature_2m: (number | null)[]
    precipitation: (number | null)[]
    precipitation_probability: (number | null)[]
    wind_speed_10m: (number | null)[]
    relative_humidity_2m: (number | null)[]
    weather_code: (number | null)[]
  }
  hourly: {
    time: string[]
    temperature_2m: (number | null)[]
    apparent_temperature: (number | null)[]
    relative_humidity_2m: (number | null)[]
    dew_point_2m: (number | null)[]
    precipitation_probability: (number | null)[]
    precipitation: (number | null)[]
    rain: (number | null)[]
    showers: (number | null)[]
    snowfall: (number | null)[]
    weather_code: (number | null)[]
    cloud_cover: (number | null)[]
    cloud_cover_low: (number | null)[]
    cloud_cover_mid: (number | null)[]
    cloud_cover_high: (number | null)[]
    visibility: (number | null)[]
    wind_speed_10m: (number | null)[]
    wind_direction_10m: (number | null)[]
    wind_gusts_10m: (number | null)[]
    uv_index: (number | null)[]
    is_day: (number | null)[]
  }
  daily: {
    time: string[]
    temperature_2m_max: (number | null)[]
    temperature_2m_min: (number | null)[]
    precipitation_sum: (number | null)[]
    rain_sum: (number | null)[]
    precipitation_probability_max: (number | null)[]
    wind_speed_10m_max: (number | null)[]
    uv_index_max: (number | null)[]
    sunrise: string[]
    sunset: string[]
  }
}

export interface ProcessedWeatherData {
  current: CurrentData | null
  minutely15: Minutely15Data[]
  hourly: HourlyData[]
  daily: DailyData[]
}

// ─── Zip / transform ──────────────────────────────────────────────────────────

export function zipWeatherData(data: RawWeatherData): ProcessedWeatherData {
  const current: CurrentData | null = data.current
    ? {
        time: data.current.time,
        temperature_2m: data.current.temperature_2m,
        relative_humidity_2m: data.current.relative_humidity_2m,
        apparent_temperature: data.current.apparent_temperature,
        precipitation: data.current.precipitation,
        weather_code: data.current.weather_code,
        cloud_cover: data.current.cloud_cover,
        wind_speed_10m: data.current.wind_speed_10m,
        wind_direction_10m: data.current.wind_direction_10m,
      }
    : null

  const minutely15: Minutely15Data[] = data.minutely_15.time.map((time, i) => ({
    time,
    temperature_2m: data.minutely_15.temperature_2m[i] ?? null,
    precipitation: data.minutely_15.precipitation[i] ?? null,
    precipitation_probability: data.minutely_15.precipitation_probability[i] ?? null,
    wind_speed_10m: data.minutely_15.wind_speed_10m[i] ?? null,
    relative_humidity_2m: data.minutely_15.relative_humidity_2m[i] ?? null,
    weather_code: data.minutely_15.weather_code[i] ?? null,
  }))

  const hourly: HourlyData[] = data.hourly.time.map((time, i) => ({
    time,
    temperature_2m: data.hourly.temperature_2m[i] ?? null,
    apparent_temperature: data.hourly.apparent_temperature[i] ?? null,
    relative_humidity_2m: data.hourly.relative_humidity_2m[i] ?? null,
    dew_point_2m: data.hourly.dew_point_2m[i] ?? null,
    precipitation_probability: data.hourly.precipitation_probability[i] ?? null,
    precipitation: data.hourly.precipitation[i] ?? null,
    rain: data.hourly.rain[i] ?? null,
    showers: data.hourly.showers[i] ?? null,
    snowfall: data.hourly.snowfall[i] ?? null,
    weather_code: data.hourly.weather_code[i] ?? null,
    cloud_cover: data.hourly.cloud_cover[i] ?? null,
    cloud_cover_low: data.hourly.cloud_cover_low[i] ?? null,
    cloud_cover_mid: data.hourly.cloud_cover_mid[i] ?? null,
    cloud_cover_high: data.hourly.cloud_cover_high[i] ?? null,
    visibility: data.hourly.visibility[i] ?? null,
    wind_speed_10m: data.hourly.wind_speed_10m[i] ?? null,
    wind_direction_10m: data.hourly.wind_direction_10m[i] ?? null,
    wind_gusts_10m: data.hourly.wind_gusts_10m[i] ?? null,
    uv_index: data.hourly.uv_index[i] ?? null,
    is_day: data.hourly.is_day[i] ?? null,
  }))

  const daily: DailyData[] = data.daily.time.map((time, i) => ({
    time,
    temperature_2m_max: data.daily.temperature_2m_max[i] ?? null,
    temperature_2m_min: data.daily.temperature_2m_min[i] ?? null,
    precipitation_sum: data.daily.precipitation_sum[i] ?? null,
    rain_sum: data.daily.rain_sum[i] ?? null,
    precipitation_probability_max: data.daily.precipitation_probability_max[i] ?? null,
    wind_speed_10m_max: data.daily.wind_speed_10m_max[i] ?? null,
    uv_index_max: data.daily.uv_index_max[i] ?? null,
    sunrise: data.daily.sunrise[i] ?? null,
    sunset: data.daily.sunset[i] ?? null,
  }))

  return { current, minutely15, hourly, daily }
}

// ─── Utilities ────────────────────────────────────────────────────────────────

export function getCurrentHourIndex(hourlyData: HourlyData[]): number {
  const now = new Date()
  const currentHour = now.getHours()
  const currentDate = now.toISOString().split("T")[0]
  const index = hourlyData.findIndex((h) => {
    const d = new Date(h.time)
    return d.toISOString().split("T")[0] === currentDate && d.getHours() === currentHour
  })
  return index >= 0 ? index : 0
}

export function getCurrentMinutely15Index(data: Minutely15Data[]): number {
  const now = new Date()
  const slotMinutes = Math.floor(now.getMinutes() / 15) * 15
  const target = new Date(now)
  target.setMinutes(slotMinutes, 0, 0)
  const targetStr = target.toISOString().slice(0, 16)
  const index = data.findIndex((d) => d.time.startsWith(targetStr))
  return index >= 0 ? index : 0
}

export function getWindDirection(degrees: number | null): string {
  if (degrees === null) return "—"
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]
  return dirs[Math.round(degrees / 45) % 8]
}

export function formatTime(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleTimeString("en-US", { hour: "numeric", hour12: true })
}

export function formatTime15(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
}

export function formatDay(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleDateString("en-US", { weekday: "short" })
}

export function formatFullDay(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })
}

export function formatSunTime(isoString: string | null): string {
  if (!isoString) return "—"
  const date = new Date(isoString)
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
}
