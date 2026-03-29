import React from 'react';
import { TrendingUp, TrendingDown, Minus, CheckCircle, AlertTriangle, XCircle, Info } from 'lucide-react';

// ── Status colour helpers ──────────────────────────────────────────────────────
export const statusColor = {
  normal:   { bg: 'bg-emerald-50',  border: 'border-emerald-200', text: 'text-emerald-700',  dot: 'bg-emerald-500'  },
  warning:  { bg: 'bg-amber-50',    border: 'border-amber-200',   text: 'text-amber-700',    dot: 'bg-amber-500'    },
  critical: { bg: 'bg-red-50',      border: 'border-red-200',     text: 'text-red-700',      dot: 'bg-red-500'      },
  info:     { bg: 'bg-sky-50',      border: 'border-sky-200',     text: 'text-sky-700',      dot: 'bg-sky-500'      },
  online:   { bg: 'bg-emerald-50',  border: 'border-emerald-200', text: 'text-emerald-700',  dot: 'bg-emerald-500'  },
  offline:  { bg: 'bg-red-50',      border: 'border-red-200',     text: 'text-red-700',      dot: 'bg-red-500'      },
  active:   { bg: 'bg-emerald-50',  border: 'border-emerald-200', text: 'text-emerald-700',  dot: 'bg-emerald-500'  },
  inactive: { bg: 'bg-slate-100',   border: 'border-slate-200',   text: 'text-slate-600',    dot: 'bg-slate-400'    },
};

// ── KPI Card ──────────────────────────────────────────────────────────────────
export const KPICard = ({ title, value, unit, status = 'normal', trend, max, icon: Icon }) => {
  const c = statusColor[status] || statusColor.normal;
  const pct = max ? Math.min(100, (value / max) * 100) : null;

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = status === 'normal'
    ? 'text-emerald-500'
    : status === 'critical' ? 'text-red-500' : 'text-amber-500';

  return (
    <div className={`rounded-2xl border p-5 transition-all hover:shadow-md ${c.bg} ${c.border}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <p className={`text-3xl font-bold mt-1 ${c.text}`}>
            {typeof value === 'number' ? value.toFixed(value % 1 ? 1 : 0) : value}
            <span className="text-base font-normal ml-1 text-slate-500">{unit}</span>
          </p>
        </div>
        <div className={`p-2 rounded-xl ${c.bg} border ${c.border}`}>
          {Icon && <Icon className={`w-5 h-5 ${c.text}`} />}
        </div>
      </div>

      {pct !== null && (
        <div className="mb-2">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Usage</span><span>{pct.toFixed(0)}% of {max} {unit}</span>
          </div>
          <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                pct > 80 ? 'bg-red-500' : pct > 60 ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center gap-1">
        <TrendIcon className={`w-4 h-4 ${trendColor}`} />
        <span className={`text-xs font-medium capitalize ${c.text}`}>{status}</span>
        <span className={`ml-auto w-2 h-2 rounded-full animate-pulse ${c.dot}`} />
      </div>
    </div>
  );
};

// ── Live Sensor Card ───────────────────────────────────────────────────────────
export const LiveSensorCard = ({ name, value, unit, status = 'normal', lastUpdate }) => {
  const c = statusColor[status] || statusColor.normal;
  return (
    <div className={`rounded-xl border p-4 ${c.bg} ${c.border} transition-all`}>
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{name}</p>
        <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${c.bg} ${c.text}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${c.dot} animate-pulse`}/>
          {status}
        </span>
      </div>
      <p className={`text-2xl font-bold ${c.text}`}>
        {typeof value === 'number' ? value.toFixed(value % 1 ? 1 : 0) : value}
        <span className="text-sm font-normal text-slate-400 ml-1">{unit}</span>
      </p>
      {lastUpdate && <p className="text-xs text-slate-400 mt-1">Updated {lastUpdate}</p>}
    </div>
  );
};

// ── Plant Mini Card (Admin monitoring grid) ────────────────────────────────────
export const PlantMiniCard = ({ client }) => {
  const health = client.health;
  const healthColor = health >= 90 ? 'text-emerald-600' : health >= 80 ? 'text-amber-600' : 'text-red-600';
  const statusC = statusColor[client.status] || statusColor.normal;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-slate-900 text-sm">{client.plantName}</h4>
          <p className="text-xs text-slate-500">{client.name}</p>
        </div>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusC.bg} ${statusC.text}`}>
          {client.status}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs mb-3">
        <div className="bg-slate-50 rounded-lg p-2">
          <p className="text-slate-400">BOD</p>
          <p className={`font-bold ${client.bod > 80 ? 'text-red-600' : client.bod > 60 ? 'text-amber-600' : 'text-emerald-600'}`}>
            {client.bod} mg/L
          </p>
        </div>
        <div className="bg-slate-50 rounded-lg p-2">
          <p className="text-slate-400">COD</p>
          <p className={`font-bold ${client.cod > 160 ? 'text-red-600' : client.cod > 120 ? 'text-amber-600' : 'text-emerald-600'}`}>
            {client.cod} mg/L
          </p>
        </div>
      </div>
      <div>
        <div className="flex justify-between text-xs mb-1">
          <span className="text-slate-400">Health</span>
          <span className={`font-bold ${healthColor}`}>{health}%</span>
        </div>
        <div className="w-full h-1.5 bg-slate-100 rounded-full">
          <div
            className={`h-1.5 rounded-full ${health >= 90 ? 'bg-emerald-500' : health >= 80 ? 'bg-amber-500' : 'bg-red-500'}`}
            style={{ width: `${health}%` }}
          />
        </div>
      </div>
    </div>
  );
};

// ── Alert Card ────────────────────────────────────────────────────────────────
export const AlertCard = ({ alert, onMarkAsRead, onResolve }) => {
  const icons = { critical: XCircle, warning: AlertTriangle, info: Info };
  const colors = {
    critical: 'bg-red-50 border-red-400 text-red-700',
    warning:  'bg-amber-50 border-amber-400 text-amber-700',
    info:     'bg-sky-50 border-sky-400 text-sky-700',
  };
  const badgeColors = {
    critical: 'bg-red-100 text-red-800',
    warning:  'bg-amber-100 text-amber-800',
    info:     'bg-sky-100 text-sky-800',
  };

  const SeverityIcon = icons[alert.severity] || Info;
  const elapsed = Math.round((Date.now() - new Date(alert.timestamp)) / 60000);
  const timeStr = elapsed < 1 ? 'Just now' : elapsed < 60 ? `${elapsed}m ago` : `${Math.round(elapsed / 60)}h ago`;

  return (
    <div className={`border-l-4 rounded-xl p-4 ${colors[alert.severity]} ${alert.read ? 'opacity-70' : ''}`}>
      <div className="flex items-start gap-3">
        <SeverityIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-semibold text-slate-900 text-sm">{alert.message}</h4>
            {!alert.read && <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{alert.plant} · {timeStr}</p>
          {alert.suggestion && (
            <p className="text-xs mt-1.5 italic text-slate-600">💡 {alert.suggestion}</p>
          )}
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeColors[alert.severity]}`}>
            {alert.severity.toUpperCase()}
          </span>
          <div className="flex gap-1">
            {!alert.read && onMarkAsRead && (
              <button
                onClick={() => onMarkAsRead(alert.id)}
                className="text-xs text-blue-600 hover:underline"
              >
                Mark read
              </button>
            )}
            {onResolve && (
              <button
                onClick={() => onResolve(alert.id)}
                className="text-xs text-emerald-600 hover:underline ml-2"
              >
                Resolve
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Stat Box ──────────────────────────────────────────────────────────────────
export const StatBox = ({ label, value, change, icon: Icon }) => (
  <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all">
    {Icon && (
      <div className="p-3 bg-sky-50 rounded-xl border border-sky-100">
        <Icon className="w-5 h-5 text-sky-600" />
      </div>
    )}
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
      <p className="text-2xl font-bold text-slate-900 mt-0.5">{value}</p>
      {typeof change === 'number' && (
        <p className={`text-xs mt-0.5 font-medium ${change >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
          {change >= 0 ? '▲' : '▼'} {Math.abs(change)}% vs last week
        </p>
      )}
    </div>
  </div>
);

// ── Status Badge ──────────────────────────────────────────────────────────────
export const StatusBadge = ({ status, children }) => {
  const c = statusColor[status] || statusColor.info;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${c.bg} ${c.text} border ${c.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {children || status}
    </span>
  );
};

// ── Modal ─────────────────────────────────────────────────────────────────────
export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 text-2xl leading-none">×</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};
