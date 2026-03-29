// Mock data for Reacto Platform

export const mockPlantData = {
  id: "plant-001",
  name: "Central STP – Mumbai",
  company: "BuildingCo Industries",
  plantType: "Municipal",
  location: "Mumbai, Maharashtra",
  capacity: 500,
  currentLoad: 450,
  status: "operational",
  lastUpdated: new Date(),
  metrics: {
    inflow:       { value: 450,  unit: "MLD",  status: "normal",   trend: "up",     max: 500 },
    treatedWater: { value: 380,  unit: "MLD",  status: "normal",   trend: "up",     max: 500 },
    reusedWater:  { value: 120,  unit: "MLD",  status: "normal",   trend: "stable", max: 200 },
    bod:          { value: 65,   unit: "mg/L", status: "warning",  trend: "down",   max: 100 },
    cod:          { value: 145,  unit: "mg/L", status: "warning",  trend: "up",     max: 200 },
    turbidity:    { value: 3.2,  unit: "NTU",  status: "normal",   trend: "stable", max: 5 },
    chlorine:     { value: 0.4,  unit: "mg/L", status: "normal",   trend: "stable", max: 1.0 },
    ph:           { value: 7.2,  unit: "pH",   status: "normal",   trend: "stable", min: 6.5, max: 8.5 },
    temperature:  { value: 28,   unit: "°C",   status: "normal",   trend: "stable", max: 40 },
    dissolvedO2:  { value: 5.8,  unit: "mg/L", status: "normal",   trend: "up",     min: 2, max: 10 }
  }
};

export const mockChartData = [
  { time: "00:00", bod: 45, cod: 120, turbidity: 2.1, inflow: 410, treated: 370 },
  { time: "02:00", bod: 48, cod: 128, turbidity: 2.4, inflow: 415, treated: 374 },
  { time: "04:00", bod: 52, cod: 135, turbidity: 2.8, inflow: 420, treated: 378 },
  { time: "06:00", bod: 68, cod: 155, turbidity: 3.5, inflow: 440, treated: 390 },
  { time: "08:00", bod: 75, cod: 165, turbidity: 3.8, inflow: 455, treated: 400 },
  { time: "10:00", bod: 80, cod: 172, turbidity: 4.0, inflow: 460, treated: 405 },
  { time: "12:00", bod: 82, cod: 178, turbidity: 4.2, inflow: 465, treated: 408 },
  { time: "14:00", bod: 78, cod: 170, turbidity: 4.0, inflow: 460, treated: 404 },
  { time: "16:00", bod: 70, cod: 160, turbidity: 3.6, inflow: 450, treated: 396 },
  { time: "18:00", bod: 65, cod: 150, turbidity: 3.3, inflow: 445, treated: 392 },
  { time: "20:00", bod: 60, cod: 145, turbidity: 3.1, inflow: 440, treated: 388 },
  { time: "22:00", bod: 55, cod: 138, turbidity: 2.8, inflow: 430, treated: 382 },
];

export const mockAlerts = [
  {
    id: 1, type: "HIGH_BOD", severity: "warning",
    message: "BOD level is increasing steadily",
    plant: "Central STP – Mumbai", timestamp: new Date(Date.now() - 5 * 60000),
    read: false, suggestion: "Increase aeration rate to improve oxygen transfer"
  },
  {
    id: 2, type: "HIGH_COD", severity: "warning",
    message: "COD exceeding threshold",
    plant: "Central STP – Mumbai", timestamp: new Date(Date.now() - 15 * 60000),
    read: false, suggestion: "Check influent quality and consider chemical treatment"
  },
  {
    id: 3, type: "SENSOR_OFFLINE", severity: "critical",
    message: "Chlorine sensor offline",
    plant: "West Wing STP", timestamp: new Date(Date.now() - 30 * 60000),
    read: false, suggestion: "Check sensor connection and recalibrate"
  },
  {
    id: 4, type: "TURBIDITY_HIGH", severity: "info",
    message: "Turbidity slightly elevated",
    plant: "Central STP – Mumbai", timestamp: new Date(Date.now() - 60 * 60000),
    read: true, suggestion: "Monitor and check filter status"
  },
  {
    id: 5, type: "PH_DRIFT", severity: "warning",
    message: "pH drifting outside optimal range",
    plant: "Eco Complex STP", timestamp: new Date(Date.now() - 90 * 60000),
    read: true, suggestion: "Adjust chemical dosing to stabilize pH"
  }
];

export const mockClients = [
  {
    id: 1, name: "BuildingCo Industries", contact: "Raj Kumar",
    email: "raj@buildingco.com", phone: "+91-9876543210",
    plantType: "Municipal", plantName: "Central STP – Mumbai",
    status: "active", subscription: "Premium",
    joinDate: "2023-06-15", capacity: 500, currentLoad: 450, health: 92,
    bod: 65, cod: 145, location: "Mumbai"
  },
  {
    id: 2, name: "GreenHotel Resorts", contact: "Priya Singh",
    email: "priya@greenhotel.com", phone: "+91-9876543211",
    plantType: "Commercial", plantName: "Hotel West STP",
    status: "active", subscription: "Standard",
    joinDate: "2023-08-20", capacity: 200, currentLoad: 160, health: 88,
    bod: 58, cod: 130, location: "Pune"
  },
  {
    id: 3, name: "Eco Living Complex", contact: "Amit Patel",
    email: "amit@ecoliving.com", phone: "+91-9876543212",
    plantType: "Residential", plantName: "Eco Complex STP",
    status: "active", subscription: "Standard",
    joinDate: "2023-10-10", capacity: 150, currentLoad: 120, health: 95,
    bod: 42, cod: 110, location: "Ahmedabad"
  },
  {
    id: 4, name: "Sunrise Textile Mills", contact: "Vinod Shah",
    email: "vinod@sunrise.com", phone: "+91-9876543213",
    plantType: "Industrial", plantName: "Textile ETP",
    status: "warning", subscription: "Premium",
    joinDate: "2022-03-05", capacity: 300, currentLoad: 290, health: 72,
    bod: 89, cod: 185, location: "Surat"
  },
  {
    id: 5, name: "City Civic Corporation", contact: "Meera Nair",
    email: "meera@citycivic.gov", phone: "+91-9876543214",
    plantType: "Municipal", plantName: "North City STP",
    status: "active", subscription: "Enterprise",
    joinDate: "2021-11-20", capacity: 800, currentLoad: 610, health: 90,
    bod: 60, cod: 138, location: "Chennai"
  }
];

export const mockDevices = [
  { id: "d-001", name: "BOD Analyzer", type: "Sensor", plant: "Central STP – Mumbai", status: "online",  lastRead: new Date(),                       dataDelay: 2,  accuracy: 99.2 },
  { id: "d-002", name: "pH Meter",     type: "Sensor", plant: "Central STP – Mumbai", status: "online",  lastRead: new Date(),                       dataDelay: 1,  accuracy: 99.8 },
  { id: "d-003", name: "Turbidity",    type: "Sensor", plant: "Central STP – Mumbai", status: "online",  lastRead: new Date(),                       dataDelay: 3,  accuracy: 98.5 },
  { id: "d-004", name: "Chlorine",     type: "Sensor", plant: "West Wing STP",        status: "offline", lastRead: new Date(Date.now() - 45 * 60000), dataDelay: 45, accuracy: 97.0 },
  { id: "d-005", name: "Flow Meter",   type: "Sensor", plant: "Hotel West STP",       status: "online",  lastRead: new Date(),                       dataDelay: 2,  accuracy: 99.5 },
  { id: "d-006", name: "COD Analyzer", type: "Sensor", plant: "Eco Complex STP",      status: "online",  lastRead: new Date(),                       dataDelay: 4,  accuracy: 98.1 },
  { id: "d-007", name: "DO Sensor",    type: "Sensor", plant: "Textile ETP",          status: "warning", lastRead: new Date(Date.now() - 10 * 60000), dataDelay: 12, accuracy: 95.0 },
  { id: "d-008", name: "Temp Probe",   type: "Sensor", plant: "North City STP",       status: "online",  lastRead: new Date(),                       dataDelay: 1,  accuracy: 99.9 },
];

export const mockReports = [
  { id: 1, month: "March 2026",     avgBod: 65, avgCod: 150, avgTurbidity: 3.2, totalWaterTreated: 14200, avgEfficiency: 90, complianceStatus: "Pass" },
  { id: 2, month: "February 2026",  avgBod: 62, avgCod: 145, avgTurbidity: 3.1, totalWaterTreated: 13500, avgEfficiency: 91, complianceStatus: "Pass" },
  { id: 3, month: "January 2026",   avgBod: 58, avgCod: 138, avgTurbidity: 2.9, totalWaterTreated: 13200, avgEfficiency: 92, complianceStatus: "Pass" },
  { id: 4, month: "December 2025",  avgBod: 70, avgCod: 162, avgTurbidity: 3.6, totalWaterTreated: 13800, avgEfficiency: 88, complianceStatus: "Pass" },
  { id: 5, month: "November 2025",  avgBod: 55, avgCod: 130, avgTurbidity: 2.7, totalWaterTreated: 12900, avgEfficiency: 93, complianceStatus: "Pass" },
];

export const mockRoles = [
  { id: 1, name: "Raj Kumar",   email: "raj@buildingco.com",  role: "Plant Manager", plant: "Central STP – Mumbai", status: "active",   lastLogin: "Today, 09:12 AM" },
  { id: 2, name: "Priya Singh", email: "priya@greenhotel.com", role: "Operator",      plant: "Hotel West STP",        status: "active",   lastLogin: "Today, 08:45 AM" },
  { id: 3, name: "Amit Patel",  email: "amit@ecoliving.com",  role: "Viewer",        plant: "Eco Complex STP",       status: "active",   lastLogin: "Yesterday" },
  { id: 4, name: "Vinod Shah",  email: "vinod@sunrise.com",   role: "Operator",      plant: "Textile ETP",           status: "inactive", lastLogin: "3 days ago" },
  { id: 5, name: "Meera Nair",  email: "meera@citycivic.gov", role: "Plant Manager", plant: "North City STP",        status: "active",   lastLogin: "Today, 07:30 AM" },
];

export const mockRawData = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  timestamp: new Date(Date.now() - i * 15 * 60000).toLocaleString(),
  plant: ["Central STP – Mumbai", "Hotel West STP", "Eco Complex STP"][i % 3],
  sensor: ["BOD Analyzer", "pH Meter", "Turbidity", "COD Analyzer"][i % 4],
  value: (Math.random() * 100 + 20).toFixed(2),
  unit: ["mg/L", "pH", "NTU", "mg/L"][i % 4],
  quality: i % 5 === 0 ? "Suspect" : "Good"
}));

export const mockUserProfile = {
  id: "user-001", name: "Rajesh Kumar",
  email: "rajesh@buildingco.com", role: "user",
  company: "BuildingCo Industries", plant: "Central STP – Mumbai",
  phone: "+91-9876543210",
  alertPreferences: { bod: true, cod: true, turbidity: true, ph: false, sensorOffline: true }
};

export const mockAdminProfile = {
  id: "admin-001", name: "Admin User",
  email: "admin@reacto.com", role: "admin",
  totalClients: 156, activePlants: 234,
  totalWaterProcessed: 125000, systemHealth: 96
};

export const mockDashboardStats = {
  totalClients: 156, activePlants: 234,
  totalWaterProcessed: 125640,
  alertsToday: 23, criticalAlerts: 2,
  systemHealth: 96, uptime: 99.8
};

export const simulateRealtimeData = (baseData) => ({
  ...baseData,
  lastUpdated: new Date(),
  metrics: {
    ...baseData.metrics,
    inflow:      { ...baseData.metrics.inflow,      value: Math.max(0, baseData.metrics.inflow.value + (Math.random() - 0.5) * 8) },
    treatedWater:{ ...baseData.metrics.treatedWater, value: Math.max(0, baseData.metrics.treatedWater.value + (Math.random() - 0.5) * 6) },
    bod:         { ...baseData.metrics.bod,          value: Math.max(0, baseData.metrics.bod.value + (Math.random() - 0.5) * 5),
                   status: baseData.metrics.bod.value > 80 ? "critical" : baseData.metrics.bod.value > 60 ? "warning" : "normal" },
    cod:         { ...baseData.metrics.cod,          value: Math.max(0, baseData.metrics.cod.value + (Math.random() - 0.5) * 8),
                   status: baseData.metrics.cod.value > 160 ? "critical" : baseData.metrics.cod.value > 120 ? "warning" : "normal" },
    turbidity:   { ...baseData.metrics.turbidity,    value: Math.max(0, baseData.metrics.turbidity.value + (Math.random() - 0.5) * 0.4),
                   status: baseData.metrics.turbidity.value > 4 ? "warning" : "normal" },
    chlorine:    { ...baseData.metrics.chlorine,     value: Math.max(0, baseData.metrics.chlorine.value + (Math.random() - 0.5) * 0.05) },
    ph:          { ...baseData.metrics.ph,           value: Math.min(14, Math.max(0, baseData.metrics.ph.value + (Math.random() - 0.5) * 0.1)) },
    temperature: { ...baseData.metrics.temperature,  value: Math.max(15, baseData.metrics.temperature.value + (Math.random() - 0.5) * 0.5) },
    dissolvedO2: { ...baseData.metrics.dissolvedO2,  value: Math.max(0, baseData.metrics.dissolvedO2.value + (Math.random() - 0.5) * 0.3) },
  }
});
