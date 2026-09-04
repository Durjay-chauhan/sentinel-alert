export type RiskLevel = "LOW" | "MODERATE" | "HIGH" | "VERY_HIGH" | "CRITICAL";

export interface RiskZone {
  id: string;
  name: string;
  district: string;
  state: string;
  /** normalized map coords 0-100 (legacy schematic map) */
  x: number;
  y: number;
  /** real world coordinates */
  lat: number;
  lng: number;
  riskScore: number;
  probability: number;
  rainfall: number;
  soilMoisture: number;
  slope: number;
  elevation: number;
  population: number;
  road: "Open" | "At risk" | "Partially blocked" | "Blocked";
  history: number;
  trend: number;
}

export function levelOf(score: number): RiskLevel {
  if (score <= 20) return "LOW";
  if (score <= 40) return "MODERATE";
  if (score <= 60) return "HIGH";
  if (score <= 80) return "VERY_HIGH";
  return "CRITICAL";
}

export const RISK_META: Record<
  RiskLevel,
  { label: string; token: string; action: string }
> = {
  LOW: { label: "Low", token: "risk-low", action: "Normal monitoring" },
  MODERATE: { label: "Moderate", token: "risk-moderate", action: "Increased monitoring" },
  HIGH: { label: "High", token: "risk-high", action: "Alert authorities" },
  VERY_HIGH: { label: "Very High", token: "risk-very-high", action: "Prepare emergency response" },
  CRITICAL: { label: "Critical", token: "risk-critical", action: "Immediate warning / evacuation" },
};

export const zones: RiskZone[] = [
  { id: "z1", lat: 27.28, lng: 88.22, name: "West Sikkim — NH-10 Section", district: "West Sikkim", state: "Sikkim", x: 22, y: 26, riskScore: 91, probability: 0.89, rainfall: 190, soilMoisture: 88, slope: 42, elevation: 1450, population: 2500, road: "Blocked", history: 6, trend: 18 },
  { id: "z2", lat: 24.99, lng: 93.5, name: "Tamenglong Ridge", district: "Tamenglong", state: "Manipur", x: 72, y: 62, riskScore: 86, probability: 0.84, rainfall: 168, soilMoisture: 82, slope: 39, elevation: 1180, population: 1800, road: "At risk", history: 4, trend: 11 },
  { id: "z3", lat: 25.27, lng: 91.73, name: "Sohra Slope Corridor", district: "East Khasi Hills", state: "Meghalaya", x: 44, y: 70, riskScore: 74, probability: 0.71, rainfall: 152, soilMoisture: 79, slope: 35, elevation: 1290, population: 940, road: "Partially blocked", history: 5, trend: 7 },
  { id: "z4", lat: 28.7, lng: 95.9, name: "Dibang Valley Cutting", district: "Dibang Valley", state: "Arunachal Pradesh", x: 82, y: 22, riskScore: 63, probability: 0.61, rainfall: 118, soilMoisture: 71, slope: 33, elevation: 1720, population: 620, road: "At risk", history: 3, trend: 5 },
  { id: "z5", lat: 25.67, lng: 94.11, name: "Kohima Bypass Hill", district: "Kohima", state: "Nagaland", x: 66, y: 41, riskScore: 52, probability: 0.5, rainfall: 96, soilMoisture: 64, slope: 28, elevation: 1490, population: 1300, road: "Open", history: 2, trend: -3 },
  { id: "z6", lat: 23.7, lng: 92.72, name: "Aizawl South Face", district: "Aizawl", state: "Mizoram", x: 58, y: 84, riskScore: 44, probability: 0.42, rainfall: 82, soilMoisture: 58, slope: 31, elevation: 1130, population: 2100, road: "Open", history: 2, trend: 4 },
  { id: "z7", lat: 25.17, lng: 93.02, name: "Haflong Rail Curve", district: "Dima Hasao", state: "Assam", x: 38, y: 52, riskScore: 34, probability: 0.33, rainfall: 61, soilMoisture: 49, slope: 24, elevation: 680, population: 1450, road: "Open", history: 3, trend: -6 },
  { id: "z8", lat: 25.1, lng: 94.36, name: "Ukhrul Foothills", district: "Ukhrul", state: "Manipur", x: 86, y: 74, riskScore: 17, probability: 0.16, rainfall: 28, soilMoisture: 34, slope: 16, elevation: 920, population: 500, road: "Open", history: 0, trend: -2 },
  { id: "z9", lat: 27.34, lng: 88.61, name: "Gangtok North Ridge", district: "Gangtok", state: "Sikkim", x: 30, y: 14, riskScore: 58, probability: 0.56, rainfall: 108, soilMoisture: 68, slope: 30, elevation: 1620, population: 3200, road: "At risk", history: 3, trend: 9 },
  { id: "z10", lat: 25.51, lng: 90.21, name: "Tura Belt", district: "West Garo Hills", state: "Meghalaya", x: 18, y: 62, riskScore: 26, probability: 0.25, rainfall: 44, soilMoisture: 41, slope: 19, elevation: 460, population: 780, road: "Open", history: 1, trend: 1 },
];

export const contributors = [
  { factor: "Rainfall (72h cumulative)", weight: 91, icon: "rain" },
  { factor: "Soil moisture saturation", weight: 82, icon: "drop" },
  { factor: "Slope angle", weight: 76, icon: "mountain" },
  { factor: "Historical landslide density", weight: 63, icon: "history" },
  { factor: "Terrain & land cover", weight: 54, icon: "terrain" },
  { factor: "Satellite change detection", weight: 47, icon: "satellite" },
];

export const forecast = [
  { time: "09:00", rain: 42, risk: 72 },
  { time: "12:00", rain: 58, risk: 81 },
  { time: "15:00", rain: 74, risk: 94 },
  { time: "18:00", rain: 66, risk: 88 },
  { time: "21:00", rain: 40, risk: 79 },
  { time: "00:00", rain: 24, risk: 68 },
];

export const riskTrend = [
  { day: "Mon", critical: 4, high: 21 },
  { day: "Tue", critical: 6, high: 26 },
  { day: "Wed", critical: 5, high: 24 },
  { day: "Thu", critical: 9, high: 31 },
  { day: "Fri", critical: 12, high: 38 },
  { day: "Sat", critical: 10, high: 35 },
  { day: "Sun", critical: 12, high: 38 },
];

export interface AlertItem {
  id: string;
  level: RiskLevel;
  title: string;
  zone: string;
  body: string;
  minutesAgo: number;
}

export const alerts: AlertItem[] = [
  { id: "a1", level: "CRITICAL", title: "Landslide probability 89%", zone: "West Sikkim — NH-10", body: "Heavy rainfall combined with soil saturation above 85%. Evacuation assessment advised.", minutesAgo: 8 },
  { id: "a2", level: "CRITICAL", title: "Road blockage detected", zone: "NH-10 Km 47", body: "Field officer confirmed debris across both lanes. Clearance team dispatched.", minutesAgo: 22 },
  { id: "a3", level: "VERY_HIGH", title: "Slope deformation detected", zone: "Tamenglong Ridge", body: "Satellite change detection flagged 2.1 m displacement over 6 hours.", minutesAgo: 42 },
  { id: "a4", level: "HIGH", title: "Heavy rainfall warning", zone: "East Khasi Hills", body: "Forecast 156 mm in next 24 hours. Risk expected to rise between 14:00–19:00.", minutesAgo: 61 },
  { id: "a5", level: "MODERATE", title: "Sensor threshold crossed", zone: "Aizawl South Face", body: "Soil moisture rose from 48% to 58% in 3 hours.", minutesAgo: 95 },
];

export interface Report {
  id: string;
  type: string;
  zone: string;
  reporter: string;
  severity: RiskLevel;
  status: "Pending" | "Verified" | "Resolved";
  minutesAgo: number;
  note: string;
}

export const reports: Report[] = [
  { id: "r1", type: "Ground crack", zone: "West Sikkim", reporter: "Field Officer · D. Lepcha", severity: "VERY_HIGH", status: "Verified", minutesAgo: 12, note: "Large cracks observed near roadside retaining wall." },
  { id: "r2", type: "Road blockage", zone: "NH-10 Km 47", reporter: "Citizen · anonymous", severity: "CRITICAL", status: "Verified", minutesAgo: 26, note: "Mud and boulders across the carriageway." },
  { id: "r3", type: "Rockfall", zone: "Tamenglong", reporter: "Citizen · S. Kamei", severity: "HIGH", status: "Pending", minutesAgo: 48, note: "Small rocks falling continuously on the bend." },
  { id: "r4", type: "Flooding", zone: "Dima Hasao", reporter: "Field Officer · R. Das", severity: "MODERATE", status: "Resolved", minutesAgo: 180, note: "Drain overflow near culvert, cleared." },
];

export const stats = [
  { label: "Critical zones", value: 12, delta: "+4 today", tone: "critical" as const },
  { label: "High risk zones", value: 38, delta: "+8 today", tone: "high" as const },
  { label: "Field reports", value: 126, delta: "+18 today", tone: "neutral" as const },
  { label: "Roads blocked", value: 17, delta: "+5 today", tone: "warn" as const },
];

export function predictRisk(i: {
  rainfall: number;
  soilMoisture: number;
  slope: number;
  elevation: number;
  history: number;
}) {
  const score =
    0.34 * Math.min(i.rainfall / 2, 100) +
    0.27 * i.soilMoisture +
    0.21 * Math.min(i.slope * 2.2, 100) +
    0.08 * Math.min(i.elevation / 25, 100) +
    0.1 * Math.min(i.history * 14, 100);
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  return { riskScore: clamped, probability: clamped / 100, riskLevel: levelOf(clamped) };
}
