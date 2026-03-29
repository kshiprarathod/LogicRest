// Export all Common components
export { KPICard } from './components/Common';
export { AlertCard } from './components/Common';
export { StatBox } from './components/Common';
export { StatusBadge } from './components/Common';
export { LoadingSpinner } from './components/Common';
export { EmptyState } from './components/Common';

// Export all Pages
export { default as LoginPage } from './pages/LoginPage';
export { default as UserDashboard } from './pages/UserDashboard';
export { default as AdminDashboard } from './pages/AdminDashboard';
export { default as LandingPage } from './pages/LandingPage';

// Export Context
export { AppProvider, useAppContext } from './context/AppContext';

// Export Mock Data
export * from './data/mockData';
