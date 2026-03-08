import React, { createContext, useContext, useEffect, useState } from 'react';

type ThemeColor = 'indigo' | 'emerald' | 'rose' | 'amber' | 'blue' | 'violet';
type ThemeFont = 'sans' | 'mono' | 'serif';

interface ThemeSettings {
  primaryColor: ThemeColor;
  fontFamily: ThemeFont;
}

interface ThemeContextType {
  theme: ThemeSettings;
  setTheme: (theme: Partial<ThemeSettings>) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeSettings>(() => {
    const saved = localStorage.getItem('studio-theme');
    return saved ? JSON.parse(saved) : { primaryColor: 'indigo', fontFamily: 'sans' };
  });

  const setTheme = (newTheme: Partial<ThemeSettings>) => {
    setThemeState(prev => {
      const updated = { ...prev, ...newTheme };
      localStorage.setItem('studio-theme', JSON.stringify(updated));
      return updated;
    });
  };

  useEffect(() => {
    const root = document.documentElement;
    
    // Set primary color variables
    const colors: Record<ThemeColor, string> = {
      indigo: '79, 70, 229',
      emerald: '16, 185, 129',
      rose: '244, 63, 94',
      amber: '245, 158, 11',
      blue: '59, 130, 246',
      violet: '139, 92, 246'
    };

    root.style.setProperty('--primary-rgb', colors[theme.primaryColor]);
    
    // Set font family
    const fonts: Record<ThemeFont, string> = {
      sans: '"Inter", ui-sans-serif, system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
      serif: '"Cormorant Garamond", serif'
    };
    root.style.setProperty('--font-family', fonts[theme.fontFamily]);
    
    // Update body class for font
    root.classList.remove('font-sans', 'font-mono', 'font-serif');
    root.classList.add(`font-${theme.fontFamily}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};
