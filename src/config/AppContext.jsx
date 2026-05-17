import { createContext, useContext, useState } from 'react';
import { mockUser } from '../services/MockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser]                     = useState(mockUser);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [theme, setTheme]                   = useState('light');  // 'light' | 'dark' | 'cherry'
  const [language, setLanguage]             = useState('English');
  const [notifications, setNotifications]   = useState({ streak: true, jobs: true, courses: false });

  return (
    <AppContext.Provider value={{
      user, setUser,
      isAuthenticated,
      login:  () => setIsAuthenticated(true),
      logout: () => setIsAuthenticated(false),
      theme, setTheme,
      language, setLanguage,
      notifications, setNotifications,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);

  if (!ctx) {
    throw new Error("useApp must be inside AppProvider");
  }

  return ctx;
};