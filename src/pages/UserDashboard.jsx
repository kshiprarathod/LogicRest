import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { KPICard, LiveSensorCard, AlertCard, StatBox } from '../components/Common';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import {
  Droplet, AlertTriangle, TrendingUp, Zap, Bell, Gauge,
  LogOut, Activity, Thermometer, Wind, Settings, Monitor,
  FileText, LayoutDashboard, ChevronDown, Save, User
} from 'lucide-react';
import { mockChartData, mockReports } from '../data/mockData';

const tabs = [
  { id: 'overview',  label: 'Dashboard',       icon: LayoutDashboard },
  { id: 'live',      label: 'Live Monitoring',  icon: Monitor },
  { id: 'alerts',    label: 'Alerts',           icon: Bell },
  { id: 'reports',   label: 'Reports',          icon: FileText },
  { id: 'settings',  label: 'Settings',         icon: Settings },
];

const pieColors = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444'];

export const UserDashboard = () => {
  const { user, plantData, alerts, logout, markAlertAsRead } = useAppContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [alertFilter, setAlertFilter] = useState('all');
  const [lastUpdated, setLastUpdated] = useState(0);
  const [settings, setSettings] = useState({
    name: user?.name || 'Rajesh Kumar',
    email: user?.email || 'rajesh@buildingco.com',
    phone: '+91-9876543210',
    plantName: 'Central STP – Mumbai',
    alertBod: true, alertCod: true, alertTurbidity: true,
    alertPh: false, alertSensor: true, alertEmail: true, alertSms: false,
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Track seconds since last update
  useEffect(() => {
    const timer = setInterval(() => setLastUpdated(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => { setLastUpdated(0); }, [plantData]);

  const handleLogout = () => { logout(); navigate('/'); };

  const unreadCount = alerts.filter(a => !a.read).length;
  const filteredAlerts = alerts.filter(a => {
    if (alertFilter === 'critical') return a.severity === 'critical';
    if (alertFilter === 'warning')  return a.severity === 'warning';
    if (alertFilter === 'unread')   return !a.read;
    return true;
  });

  const m = plantData?.metrics || {};

  const flowData = mockChartData.map(p => ({ time: p.time, inflow: p.inflow, treated: p.treated }));
  const qualityMix = [
    { name: 'BOD',           value: Math.round(((m.bod?.value || 65) / 100) * 100) },
    { name: 'COD',           value: Math.round(((m.cod?.value || 145) / 200) * 100) },
    { name: 'Turbidity',     value: Math.round(((m.turbidity?.value || 3.2) / 5) * 100) },
    { name: 'Reserve Cap.',  value: Math.max(0, 100 - Math.round(((plantData?.currentLoad || 0) / (plantData?.capacity || 1)) * 100)) },
  ];

  const handleSaveSettings = () => {
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* ── Header ── */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-sky-500 to-cyan-600 text-white p-2 rounded-xl shadow-lg shadow-sky-200">
              <Droplet className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Reacto</h1>
              <p className="text-xs text-slate-500">{plantData?.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-600 font-medium bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Live · {lastUpdated}s ago
            </span>
            {unreadCount > 0 && (
              <button onClick={() => setActiveTab('alerts')} className="relative p-2 hover:bg-slate-100 rounded-lg">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">{unreadCount}</span>
              </button>
            )}
            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {user?.name?.[0] || 'U'}
              </div>
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-slate-900">{user?.name}</p>
                <p className="text-xs text-slate-500">Plant Manager</p>
              </div>
              <button onClick={handleLogout} className="p-1.5 hover:bg-slate-100 rounded-lg ml-1" title="Logout">
                <LogOut className="w-4 h-4 text-slate-500" />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto scrollbar-none">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-sky-600 text-sky-700'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {tab.id === 'alerts' && unreadCount > 0 && (
                    <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">{unreadCount}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">

        {/* ══ DASHBOARD TAB ══ */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Hero banner */}
            <div className="bg-gradient-to-r from-sky-600 via-cyan-600 to-emerald-600 rounded-2xl text-white p-6 shadow-xl shadow-cyan-200">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-sky-100">Live Operations</p>
                  <h2 className="text-2xl md:text-3xl font-bold mt-1">Water Treatment Command Center</h2>
                  <p className="text-sm text-cyan-100 mt-1">Auto-updating every 3 seconds from connected sensors</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: 'Current Load', value: `${(m.inflow?.value || 0).toFixed(0)} MLD` },
                    { label: 'Capacity',     value: `${plantData?.capacity} MLD` },
                    { label: 'Active Alerts',value: alerts.filter(a => !a.read).length },
                    { label: 'Compliance',   value: '98.6%' },
                  ].map(s => (
                    <div key={s.label} className="bg-white/15 rounded-xl p-3 backdrop-blur-sm text-center">
                      <p className="text-xs text-cyan-100">{s.label}</p>
                      <p className="text-xl font-bold">{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* KPI Grid */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Real-time KPIs</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard title="Inflow"    value={m.inflow?.value}    unit="MLD"  status={m.inflow?.status}    trend={m.inflow?.trend}    max={500} icon={Droplet} />
                <KPICard title="BOD"       value={m.bod?.value}       unit="mg/L" status={m.bod?.status}       trend={m.bod?.trend}       max={100} icon={TrendingUp} />
                <KPICard title="COD"       value={m.cod?.value}       unit="mg/L" status={m.cod?.status}       trend={m.cod?.trend}       max={200} icon={Zap} />
                <KPICard title="Turbidity" value={m.turbidity?.value} unit="NTU"  status={m.turbidity?.status} trend={m.turbidity?.trend} max={5}   icon={AlertTriangle} />
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl border border-slate-200 p-5 lg:col-span-2 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">BOD & COD Trends (24h)</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={mockChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="bod" stroke="#3b82f6" strokeWidth={2} dot={false} name="BOD" />
                    <Line type="monotone" dataKey="cod" stroke="#f97316" strokeWidth={2} dot={false} name="COD" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-3">Quality Load Mix</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={qualityMix} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                      {qualityMix.map((_, i) => <Cell key={i} fill={pieColors[i % pieColors.length]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 lg:col-span-2 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Inflow vs Treated Water (24h)</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={flowData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="inflow"  stroke="#0284c7" fill="#7dd3fc" fillOpacity={0.4} name="Inflow" />
                    <Area type="monotone" dataKey="treated" stroke="#0f766e" fill="#99f6e4" fillOpacity={0.4} name="Treated" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-3">Turbidity (24h)</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={mockChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="turbidity" fill="#0891b2" radius={[4, 4, 0, 0]} name="Turbidity" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Stat Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatBox label="Treated Water"  value={`${(m.treatedWater?.value || 380).toFixed(0)} MLD`} change={12} icon={Droplet} />
              <StatBox label="Reused Water"   value={`${(m.reusedWater?.value || 120).toFixed(0)} MLD`} change={5}  icon={TrendingUp} />
              <StatBox label="System Health"  value="92%"  icon={Gauge} />
              <StatBox label="Platform Uptime" value="99.8%" icon={Activity} />
            </div>

            {/* AI Guidance */}
            <div className="bg-gradient-to-r from-sky-50 to-cyan-50 border border-cyan-200 rounded-xl p-5">
              <h3 className="font-bold text-cyan-900 mb-3">🤖 AI Guidance</h3>
              <div className="space-y-2 text-sm text-cyan-800">
                <p className={`flex items-center gap-2 ${m.bod?.status === 'normal' ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {m.bod?.status === 'normal' ? '✅' : '⚠️'} BOD at {(m.bod?.value || 0).toFixed(1)} mg/L — {m.bod?.status === 'normal' ? 'within limits' : 'consider increasing aeration rate'}
                </p>
                <p className={`flex items-center gap-2 ${m.cod?.status === 'normal' ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {m.cod?.status === 'normal' ? '✅' : '⚠️'} COD at {(m.cod?.value || 0).toFixed(1)} mg/L — {m.cod?.status === 'normal' ? 'stable' : 'check influent quality'}
                </p>
                <p className="flex items-center gap-2 text-emerald-700">✅ Plant operating at {Math.round(((plantData?.currentLoad || 0) / (plantData?.capacity || 1)) * 100)}% load — efficiency optimal</p>
              </div>
            </div>
          </div>
        )}

        {/* ══ LIVE MONITORING TAB ══ */}
        {activeTab === 'live' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Live Sensor Monitoring</h2>
              <span className="flex items-center gap-2 text-sm text-emerald-600 font-semibold bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Real-time · updates every 3s
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LiveSensorCard name="BOD"           value={m.bod?.value}         unit="mg/L" status={m.bod?.status}       lastUpdate={`${lastUpdated}s ago`} />
              <LiveSensorCard name="COD"           value={m.cod?.value}         unit="mg/L" status={m.cod?.status}       lastUpdate={`${lastUpdated}s ago`} />
              <LiveSensorCard name="Turbidity"     value={m.turbidity?.value}   unit="NTU"  status={m.turbidity?.status} lastUpdate={`${lastUpdated}s ago`} />
              <LiveSensorCard name="Chlorine"      value={m.chlorine?.value}    unit="mg/L" status={m.chlorine?.status}  lastUpdate={`${lastUpdated}s ago`} />
              <LiveSensorCard name="pH"            value={m.ph?.value}          unit="pH"   status={m.ph?.status}        lastUpdate={`${lastUpdated}s ago`} />
              <LiveSensorCard name="Temperature"   value={m.temperature?.value} unit="°C"   status={m.temperature?.status}  lastUpdate={`${lastUpdated}s ago`} />
              <LiveSensorCard name="Dissolved O₂"  value={m.dissolvedO2?.value} unit="mg/L" status={m.dissolvedO2?.status}  lastUpdate={`${lastUpdated}s ago`} />
              <LiveSensorCard name="Inflow"        value={m.inflow?.value}      unit="MLD"  status={m.inflow?.status}    lastUpdate={`${lastUpdated}s ago`} />
              <LiveSensorCard name="Treated Water" value={m.treatedWater?.value}unit="MLD"  status={m.treatedWater?.status}  lastUpdate={`${lastUpdated}s ago`} />
              <LiveSensorCard name="Reused Water"  value={m.reusedWater?.value} unit="MLD"  status={m.reusedWater?.status}   lastUpdate={`${lastUpdated}s ago`} />
            </div>

            {/* Sensor status table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900">Sensor Status Overview</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                    <tr>
                      {['Sensor', 'Current Value', 'Status', 'Threshold', 'Action'].map(h => (
                        <th key={h} className="px-5 py-3 text-left font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'BOD Analyzer',      value: m.bod?.value,         unit: 'mg/L', status: m.bod?.status,         max: 100 },
                      { name: 'COD Analyzer',      value: m.cod?.value,         unit: 'mg/L', status: m.cod?.status,         max: 200 },
                      { name: 'Turbidity Sensor',  value: m.turbidity?.value,   unit: 'NTU',  status: m.turbidity?.status,   max: 5   },
                      { name: 'Chlorine Sensor',   value: m.chlorine?.value,    unit: 'mg/L', status: m.chlorine?.status,    max: 1   },
                      { name: 'pH Meter',          value: m.ph?.value,          unit: 'pH',   status: m.ph?.status,          max: 8.5 },
                      { name: 'Temperature Probe', value: m.temperature?.value, unit: '°C',   status: m.temperature?.status, max: 40  },
                      { name: 'DO Sensor',         value: m.dissolvedO2?.value, unit: 'mg/L', status: m.dissolvedO2?.status, max: 10  },
                    ].map((sensor, i) => {
                      const color = sensor.status === 'critical' ? 'text-red-600' : sensor.status === 'warning' ? 'text-amber-600' : 'text-emerald-600';
                      const badge = sensor.status === 'critical' ? 'bg-red-100 text-red-700' : sensor.status === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700';
                      return (
                        <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="px-5 py-3 font-medium text-slate-900">{sensor.name}</td>
                          <td className={`px-5 py-3 font-bold ${color}`}>{typeof sensor.value === 'number' ? sensor.value.toFixed(1) : '—'} {sensor.unit}</td>
                          <td className="px-5 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${badge}`}>{sensor.status}</span></td>
                          <td className="px-5 py-3 text-slate-500">Max {sensor.max} {sensor.unit}</td>
                          <td className="px-5 py-3">
                            {sensor.status !== 'normal'
                              ? <span className="text-amber-600 font-medium">⚠ Check required</span>
                              : <span className="text-emerald-600">✓ Normal</span>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ══ ALERTS TAB ══ */}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-bold text-slate-900 mr-auto">Alert Center</h2>
              {['all', 'critical', 'warning', 'unread'].map(f => (
                <button
                  key={f}
                  onClick={() => setAlertFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                    alertFilter === f
                      ? f === 'critical' ? 'bg-red-600 text-white' : f === 'warning' ? 'bg-amber-500 text-white' : 'bg-sky-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                  {f === 'unread' && unreadCount > 0 && ` (${unreadCount})`}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredAlerts.length > 0 ? filteredAlerts.map(alert => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  onMarkAsRead={markAlertAsRead}
                />
              )) : (
                <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
                  <Bell className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 font-medium">No {alertFilter !== 'all' ? alertFilter : ''} alerts</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══ REPORTS TAB ══ */}
        {activeTab === 'reports' && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-slate-900">Monthly Reports</h2>
            {mockReports.map(report => (
              <div key={report.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-bold text-slate-900">{report.month}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${report.complianceStatus === 'Pass' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {report.complianceStatus === 'Pass' ? '✅' : '❌'} {report.complianceStatus}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {[
                    { label: 'Avg BOD',        value: report.avgBod,          unit: 'mg/L', color: 'text-blue-600' },
                    { label: 'Avg COD',        value: report.avgCod,          unit: 'mg/L', color: 'text-orange-600' },
                    { label: 'Avg Turbidity',  value: report.avgTurbidity,    unit: 'NTU',  color: 'text-cyan-600' },
                    { label: 'Water Treated',  value: report.totalWaterTreated, unit: 'MLD', color: 'text-green-600' },
                    { label: 'Avg Efficiency', value: `${report.avgEfficiency}%`, unit: '',  color: 'text-purple-600' },
                    { label: 'Compliance',     value: report.complianceStatus, unit: '',    color: 'text-emerald-600' },
                  ].map(s => (
                    <div key={s.label} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1">{s.label}</p>
                      <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                      {s.unit && <p className="text-xs text-slate-400 mt-0.5">{s.unit}</p>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ══ SETTINGS TAB ══ */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-2xl">
            <h2 className="text-xl font-bold text-slate-900">Settings</h2>

            {/* Profile */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                <User className="w-5 h-5 text-sky-600" />
                <h3 className="font-bold text-slate-900">Profile Information</h3>
              </div>
              <div className="p-6 space-y-4">
                {[
                  { label: 'Full Name', key: 'name', type: 'text' },
                  { label: 'Email',     key: 'email', type: 'email' },
                  { label: 'Phone',     key: 'phone', type: 'tel' },
                  { label: 'Plant Name',key: 'plantName', type: 'text' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">{f.label}</label>
                    <input
                      type={f.type}
                      value={settings[f.key]}
                      onChange={e => setSettings(s => ({ ...s, [f.key]: e.target.value }))}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Alert Preferences */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                <Bell className="w-5 h-5 text-sky-600" />
                <h3 className="font-bold text-slate-900">Alert Preferences</h3>
              </div>
              <div className="p-6 space-y-3">
                {[
                  { key: 'alertBod',     label: 'BOD High Alert' },
                  { key: 'alertCod',     label: 'COD High Alert' },
                  { key: 'alertTurbidity', label: 'Turbidity High Alert' },
                  { key: 'alertPh',      label: 'pH Drift Alert' },
                  { key: 'alertSensor',  label: 'Sensor Offline Alert' },
                  { key: 'alertEmail',   label: 'Email Notifications' },
                  { key: 'alertSms',     label: 'SMS Notifications' },
                ].map(pref => (
                  <div key={pref.key} className="flex items-center justify-between py-2 border-b border-slate-50">
                    <span className="text-sm font-medium text-slate-700">{pref.label}</span>
                    <button
                      onClick={() => setSettings(s => ({ ...s, [pref.key]: !s[pref.key] }))}
                      className={`relative w-11 h-6 rounded-full transition-colors ${settings[pref.key] ? 'bg-sky-500' : 'bg-slate-200'}`}
                    >
                      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${settings[pref.key] ? 'translate-x-5' : ''}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleSaveSettings}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all ${settingsSaved ? 'bg-emerald-500' : 'bg-sky-600 hover:bg-sky-700'}`}
            >
              <Save className="w-4 h-4" />
              {settingsSaved ? '✓ Saved!' : 'Save Settings'}
            </button>
          </div>
        )}

      </main>
    </div>
  );
};

export default UserDashboard;
