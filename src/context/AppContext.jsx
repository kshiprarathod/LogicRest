import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockPlantData, simulateRealtimeData, mockAlerts, mockClients, mockAdminProfile, mockUserProfile } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [plantData, setPlantData] = useState(mockPlantData);
  const [alerts, setAlerts] = useState(mockAlerts);
  const [loading, setLoading] = useState(false);

  // Simulate real-time data updates
  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = setInterval(() => {
      setPlantData(prev => simulateRealtimeData(prev));
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const login = (email, password, role) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const userData = role === 'admin' ? mockAdminProfile : mockUserProfile;
      setUser({ ...userData, email });
      setIsAuthenticated(true);
      setLoading(false);
    }, 1000);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const addAlert = (newAlert) => {
    setAlerts(prev => [
      { ...newAlert, id: Math.max(...prev.map(a => a.id), 0) + 1, timestamp: new Date(), read: false },
      ...prev
    ]);
  };

  const markAlertAsRead = (alertId) => {
    setAlerts(prev =>
      prev.map(alert => alert.id === alertId ? { ...alert, read: true } : alert)
    );
  };

  return (
    <AppContext.Provider value={{
      user,
      isAuthenticated,
      plantData,
      alerts,
      loading,
      login,
      logout,
      addAlert,
      markAlertAsRead,
      setPlantData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
