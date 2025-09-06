export const AQI_STEPS = [
    { max: 50, label: "Good", color: "bg-emerald-500", ring: "ring-emerald-500", text: "text-emerald-600" },
    { max: 100, label: "Moderate", color: "bg-yellow-400", ring: "ring-yellow-400", text: "text-yellow-600" },
    { max: 150, label: "Unhealthy for SG", color: "bg-orange-500", ring: "ring-orange-500", text: "text-orange-600" },
    { max: 200, label: "Unhealthy", color: "bg-red-500", ring: "ring-red-500", text: "text-red-600" },
    { max: 300, label: "Very Unhealthy", color: "bg-purple-600", ring: "ring-purple-600", text: "text-purple-600" },
    { max: Infinity, label: "Hazardous", color: "bg-rose-700", ring: "ring-rose-700", text: "text-rose-700" },
] as const;

export type AQIInfo = (typeof AQI_STEPS)[number];

export function getAQIInfo(aqi: number): AQIInfo {
    for (const s of AQI_STEPS) if (aqi <= s.max) return s as AQIInfo;
    return AQI_STEPS[AQI_STEPS.length - 1] as AQIInfo;
}

export function clsx(...parts: Array<string | null | undefined | false>) {
    return parts.filter(Boolean).join(" ");
}

export type PollutantKey = "pm2_5" | "pm10" | "o3" | "co" | "no2" | "so2";
export interface Pollutant { key: PollutantKey; label: string; value: number; unit: string; }
export interface AQIData {
    city: string;
    updatedAt: string; // ISO
    aqi: number;
    pollutants: Pollutant[];
    trend24h: { t: string; aqi: number }[];
}

export const MOCK_DATA: AQIData = {
    city: "Jakarta, ID",
    updatedAt: new Date().toISOString(),
    aqi: 82,
    pollutants: [
        { key: "pm2_5", label: "PM2.5", value: 22, unit: "µg/m³" },
        { key: "pm10", label: "PM10", value: 35, unit: "µg/m³" },
        { key: "o3", label: "O₃", value: 118, unit: "µg/m³" },
        { key: "co", label: "CO", value: 0.7, unit: "ppm" },
        { key: "no2", label: "NO₂", value: 23, unit: "µg/m³" },
        { key: "so2", label: "SO₂", value: 14, unit: "µg/m³" },
    ],
    trend24h: Array.from({ length: 24 }, (_, i) => ({ t: `${i}:00`, aqi: 50 + Math.round(35 * Math.sin(i/3)) })),
};