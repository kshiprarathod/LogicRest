import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { StatBox, StatusBadge, AlertCard, PlantMiniCard, Modal } from '../components/Common';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, Legend
} from 'recharts';
import {
  Users, Building2, Droplet, AlertTriangle, LogOut,
  Trash2, Edit2, Plus, Search, Download, Activity,
  Gauge, Database, ShieldCheck, Monitor, LayoutDashboard,
  Bell, ChevronDown
} from 'lucide-react';
import {
  mockClients, mockDashboardStats, mockDevices,
  mockAlerts, mockChartData, mockRoles, mockRawData
} from '../data/mockData';

const tabs = [
  { id: 'overview',  label: 'Overview',        icon: LayoutDashboard },
  { id: 'live',      label: 'Live Monitoring',  icon: Monitor },
  { id: 'clients',   label: 'Clients',          icon: Users },
  { id: 'alerts',    label: 'Alert Center',     icon: Bell },
  { id: 'devices',   label: 'Devices',          icon: Activity },
  { id: 'data',      label: 'Data Management',  icon: Database },
  { id: 'roles',     label: 'Role Management',  icon: ShieldCheck },
];

const COLORS = ['#22c55e', '#eab308', '#ef4444'];

export const AdminDashboard = () => {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [clients, setClients] = useState(mockClients);
  const [alerts, setAlerts] = useState(mockAlerts);
  const [roles, setRoles] = useState(mockRoles);
  const [alertFilter, setAlertFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editClient, setEditClient] = useState(null);
  const [newClient, setNewClient] = useState({ name: '', contact: '', email: '', phone: '', plantType: 'Municipal', plantName: '', capacity: '', location: '' });

  const handleLogout = () => { logout(); navigate('/'); };

  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAlerts = alerts.filter(a => {
    if (alertFilter === 'critical') return a.severity === 'critical';
    if (alertFilter === 'warning')  return a.severity === 'warning';
    if (alertFilter === 'unread')   return !a.read;
    return true;
  });

  const healthData = [
    { name: 'Healthy (≥90%)', value: clients.filter(c => c.health >= 90).length },
    { name: 'Good (80–89%)',  value: clients.filter(c => c.health >= 80 && c.health < 90).length },
    { name: 'Fair (<80%)',    value: clients.filter(c => c.health < 80).length },
  ];

  const trendData = mockChartData.map((item, i) => ({
    time: item.time,
    uptime: 96 + ((i % 3) + 1) * 0.6,
    alerts: 10 - (i % 4),
  }));

  const handleAddClient = () => {
    if (!newClient.name || !newClient.email) return;
    setClients(prev => [...prev, {
      ...newClient, id: Date.now(), status: 'active', subscription: 'Standard',
      joinDate: new Date().toISOString().split('T')[0],
      capacity: +newClient.capacity || 100, currentLoad: 0, health: 100,
      bod: 40, cod: 100,
    }]);
    setNewClient({ name: '', contact: '', email: '', phone: '', plantType: 'Municipal', plantName: '', capacity: '', location: '' });
    setShowAddModal(false);
  };

  const handleDeleteClient = (id) => setClients(prev => prev.filter(c => c.id !== id));
  const handleResolveAlert = (id) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  const handleMarkRead = (id) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));

  const exportCSV = (data, filename) => {
    const keys = Object.keys(data[0]);
    const csv = [keys.join(','), ...data.map(row => keys.map(k => `"${row[k]}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; a.click();
  };

  const unreadAlerts = alerts.filter(a => !a.read).length;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* ── Header ── */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-2 rounded-xl shadow-lg shadow-blue-200">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Reacto Admin</h1>
              <p className="text-xs text-slate-500">Operations Intelligence Panel</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {unreadAlerts > 0 && (
              <button onClick={() => setActiveTab('alerts')} className="relative p-2 hover:bg-slate-100 rounded-lg">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">{unreadAlerts}</span>
              </button>
            )}
            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">A</div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-slate-900">{user?.name || 'Admin'}</p>
                <p className="text-xs text-slate-500">System Administrator</p>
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
                      ? 'border-blue-600 text-blue-700'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {tab.id === 'alerts' && unreadAlerts > 0 && (
                    <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">{unreadAlerts}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">

        {/* ══ OVERVIEW TAB ══ */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Hero */}
            <div className="bg-gradient-to-r from-blue-700 via-sky-700 to-cyan-700 rounded-2xl text-white p-6 shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <p className="text-xs tracking-widest uppercase text-sky-100">Executive Overview</p>
                  <h2 className="text-2xl md:text-3xl font-bold mt-1">Network-Wide Water Operations</h2>
                  <p className="text-sm text-blue-100 mt-1">Cross-client health, alerting, and performance</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: 'Total Alerts',   value: mockDashboardStats.alertsToday },
                    { label: 'Critical',        value: mockDashboardStats.criticalAlerts },
                    { label: 'Uptime',          value: `${mockDashboardStats.uptime}%` },
                    { label: 'Network Score',   value: `${mockDashboardStats.systemHealth}/100` },
                  ].map(s => (
                    <div key={s.label} className="bg-white/15 rounded-xl p-3 backdrop-blur-sm text-center">
                      <p className="text-xs text-blue-100">{s.label}</p>
                      <p className="text-xl font-bold">{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatBox label="Total Clients"    value={mockDashboardStats.totalClients}    icon={Users} />
              <StatBox label="Active Plants"    value={mockDashboardStats.activePlants}    icon={Building2} />
              <StatBox label="Water Processed"  value={`${(mockDashboardStats.totalWaterProcessed / 1000).toFixed(0)}K MLD`} icon={Droplet} />
              <StatBox label="System Health"    value={`${mockDashboardStats.systemHealth}%`} icon={Gauge} />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Plant Health Distribution</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={healthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Health Status Breakdown</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={healthData} cx="50%" cy="50%" innerRadius={60} outerRadius={95} paddingAngle={4} dataKey="value">
                      {healthData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Uptime & Alert Trend</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="uptime"  stroke="#0ea5e9" fill="#bae6fd" fillOpacity={0.5} name="Uptime %" />
                    <Area type="monotone" dataKey="alerts"  stroke="#ef4444" fill="#fecaca" fillOpacity={0.3} name="Alerts" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ══ LIVE MONITORING TAB ══ */}
        {activeTab === 'live' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">All Plants – Live Status</h2>
              <span className="flex items-center gap-2 text-sm text-emerald-600 font-semibold bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Live
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {clients.map(client => (
                <PlantMiniCard key={client.id} client={client} />
              ))}
            </div>
          </div>
        )}

        {/* ══ CLIENTS TAB ══ */}
        {activeTab === 'clients' && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search clients, contacts, locations..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-700 transition"
              >
                <Plus className="w-4 h-4" /> Add Client
              </button>
              <button
                onClick={() => exportCSV(clients, 'clients.csv')}
                className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-slate-200 transition"
              >
                <Download className="w-4 h-4" /> Export CSV
              </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      {['Company', 'Contact', 'Plant Type', 'Location', 'Capacity', 'Health', 'Status', 'Actions'].map(h => (
                        <th key={h} className="px-5 py-3 text-left font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredClients.map(client => (
                      <tr key={client.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-900">{client.name}</p>
                          <p className="text-xs text-slate-400">{client.email}</p>
                        </td>
                        <td className="px-5 py-4">
                          <p className="text-slate-800">{client.contact}</p>
                          <p className="text-xs text-slate-400">{client.phone}</p>
                        </td>
                        <td className="px-5 py-4 text-slate-700">{client.plantType}</td>
                        <td className="px-5 py-4 text-slate-700">{client.location}</td>
                        <td className="px-5 py-4 text-slate-700">{client.capacity} MLD</td>
                        <td className="px-5 py-4">
                          <div className="w-20 h-1.5 bg-slate-100 rounded-full mb-1">
                            <div
                              className={`h-1.5 rounded-full ${client.health >= 90 ? 'bg-emerald-500' : client.health >= 80 ? 'bg-amber-500' : 'bg-red-500'}`}
                              style={{ width: `${client.health}%` }}
                            />
                          </div>
                          <p className="text-xs text-slate-500">{client.health}%</p>
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={client.status}>{client.status}</StatusBadge>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex gap-1">
                            <button
                              onClick={() => { setEditClient({ ...client }); setShowEditModal(true); }}
                              className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-600 transition"
                            ><Edit2 className="w-4 h-4" /></button>
                            <button
                              onClick={() => handleDeleteClient(client.id)}
                              className="p-1.5 hover:bg-red-50 rounded-lg text-red-500 transition"
                            ><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ══ ALERT CENTER TAB ══ */}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-bold text-slate-900 mr-auto">Alert Control Center</h2>
              {['all', 'critical', 'warning', 'unread'].map(f => (
                <button
                  key={f}
                  onClick={() => setAlertFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                    alertFilter === f
                      ? f === 'critical' ? 'bg-red-600 text-white' : f === 'warning' ? 'bg-amber-500 text-white' : 'bg-blue-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                  {f === 'unread' && unreadAlerts > 0 && ` (${unreadAlerts})`}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredAlerts.length > 0 ? filteredAlerts.map(alert => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  onMarkAsRead={handleMarkRead}
                  onResolve={handleResolveAlert}
                />
              )) : (
                <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
                  <Bell className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500">No {alertFilter !== 'all' ? alertFilter : ''} alerts</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══ DEVICES TAB ══ */}
        {activeTab === 'devices' && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-slate-900">Device Monitoring</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {mockDevices.map(device => (
                <div key={device.id} className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-slate-900 text-sm">{device.name}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{device.type} · {device.plant}</p>
                    </div>
                    <StatusBadge status={device.status}>{device.status}</StatusBadge>
                  </div>
                  <div className="space-y-2 text-xs border-t border-slate-100 pt-3 mt-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Last Reading</span>
                      <span className="font-medium text-slate-700">{new Date(device.lastRead).toLocaleTimeString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Data Delay</span>
                      <span className={`font-medium ${device.dataDelay > 10 ? 'text-red-500' : 'text-slate-700'}`}>{device.dataDelay}s</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Accuracy</span>
                      <span className="font-medium text-slate-700">{device.accuracy}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ DATA MANAGEMENT TAB ══ */}
        {activeTab === 'data' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="text-xl font-bold text-slate-900">Raw Sensor Data</h2>
              <button
                onClick={() => exportCSV(mockRawData, 'sensor_data.csv')}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-700 transition"
              >
                <Download className="w-4 h-4" /> Export CSV
              </button>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      {['#', 'Timestamp', 'Plant', 'Sensor', 'Value', 'Unit', 'Quality'].map(h => (
                        <th key={h} className="px-5 py-3 text-left font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {mockRawData.map(row => (
                      <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-5 py-3 text-slate-400">{row.id}</td>
                        <td className="px-5 py-3 text-slate-600">{row.timestamp}</td>
                        <td className="px-5 py-3 font-medium text-slate-900">{row.plant}</td>
                        <td className="px-5 py-3 text-slate-700">{row.sensor}</td>
                        <td className="px-5 py-3 font-bold text-blue-700">{row.value}</td>
                        <td className="px-5 py-3 text-slate-500">{row.unit}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${row.quality === 'Good' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                            {row.quality}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ══ ROLE MANAGEMENT TAB ══ */}
        {activeTab === 'roles' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="text-xl font-bold text-slate-900">Role Management</h2>
              <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-700 transition">
                <Plus className="w-4 h-4" /> Add User
              </button>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      {['User', 'Email', 'Role', 'Plant', 'Last Login', 'Status', 'Actions'].map(h => (
                        <th key={h} className="px-5 py-3 text-left font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {roles.map(u => (
                      <tr key={u.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                              {u.name[0]}
                            </div>
                            <span className="font-medium text-slate-900">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-slate-500">{u.email}</td>
                        <td className="px-5 py-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            u.role === 'Plant Manager' ? 'bg-blue-100 text-blue-700' :
                            u.role === 'Operator' ? 'bg-purple-100 text-purple-700' :
                            'bg-slate-100 text-slate-700'
                          }`}>{u.role}</span>
                        </td>
                        <td className="px-5 py-4 text-slate-600 text-xs">{u.plant}</td>
                        <td className="px-5 py-4 text-slate-500 text-xs">{u.lastLogin}</td>
                        <td className="px-5 py-4"><StatusBadge status={u.status}>{u.status}</StatusBadge></td>
                        <td className="px-5 py-4">
                          <div className="flex gap-1">
                            <button className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-600"><Edit2 className="w-4 h-4" /></button>
                            <button
                              onClick={() => setRoles(prev => prev.filter(r => r.id !== u.id))}
                              className="p-1.5 hover:bg-red-50 rounded-lg text-red-500"
                            ><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── Add Client Modal ── */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Client">
        <div className="space-y-4">
          {[
            { label: 'Company Name *', key: 'name', type: 'text', placeholder: 'ACME Industries' },
            { label: 'Contact Person', key: 'contact', type: 'text', placeholder: 'John Doe' },
            { label: 'Email *',        key: 'email', type: 'email', placeholder: 'john@acme.com' },
            { label: 'Phone',          key: 'phone', type: 'tel', placeholder: '+91-9876543210' },
            { label: 'Plant Name',     key: 'plantName', type: 'text', placeholder: 'Main STP Plant' },
            { label: 'Location',       key: 'location', type: 'text', placeholder: 'Mumbai' },
            { label: 'Capacity (MLD)', key: 'capacity', type: 'number', placeholder: '100' },
          ].map(f => (
            <div key={f.key}>
              <label className="block text-xs font-semibold text-slate-700 mb-1">{f.label}</label>
              <input
                type={f.type}
                placeholder={f.placeholder}
                value={newClient[f.key]}
                onChange={e => setNewClient(s => ({ ...s, [f.key]: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Plant Type</label>
            <select
              value={newClient.plantType}
              onChange={e => setNewClient(s => ({ ...s, plantType: e.target.value }))}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {['Municipal', 'Commercial', 'Residential', 'Industrial'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowAddModal(false)} className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50">Cancel</button>
            <button onClick={handleAddClient} className="flex-1 py-2 rounded-lg bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700">Add Client</button>
          </div>
        </div>
      </Modal>

      {/* ── Edit Client Modal ── */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Client">
        {editClient && (
          <div className="space-y-4">
            {[
              { label: 'Company Name', key: 'name', type: 'text' },
              { label: 'Contact Person', key: 'contact', type: 'text' },
              { label: 'Email', key: 'email', type: 'email' },
              { label: 'Phone', key: 'phone', type: 'tel' },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{f.label}</label>
                <input
                  type={f.type}
                  value={editClient[f.key]}
                  onChange={e => setEditClient(s => ({ ...s, [f.key]: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowEditModal(false)} className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50">Cancel</button>
              <button
                onClick={() => {
                  setClients(prev => prev.map(c => c.id === editClient.id ? editClient : c));
                  setShowEditModal(false);
                }}
                className="flex-1 py-2 rounded-lg bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminDashboard;
