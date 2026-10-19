import React, { createContext, useContext, useEffect } from 'react';

export type ThemePreference = 'unified';
export type ResolvedTheme = 'unified';

interface ThemeContextType {
  theme: string;
  resolvedTheme: string;
  setTheme: () => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'unified',
  resolvedTheme: 'unified',
  setTheme: () => {},
  toggleTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // Ensure dark class is purged from root
    document.documentElement.classList.remove('dark');
    try {
      localStorage.removeItem('bsn_theme_preference');
    } catch (e) {}
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: 'unified', resolvedTheme: 'unified', setTheme: () => {}, toggleTheme: () => {} }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
