import React, { createContext, useContext, useState, useEffect } from 'react';
import { DATA } from './data';

const STORAGE_KEY = 'portfolio_admin_data_v1';

const PortfolioContext = createContext(null);

const mergeWithDefaults = (saved) => {
  if (!saved) return DATA;
  return {
    ...DATA,
    ...saved,
    // Preserve React icon elements on contacts while allowing URL/label edits
    contacts: DATA.contacts.map((c, idx) => ({
      ...c,
      ...(saved.contacts && saved.contacts[idx] ? { url: saved.contacts[idx].url, label: saved.contacts[idx].label } : {}),
    })),
    skills: {
      ...DATA.skills,
      ...(saved.skills || {}),
    },
  };
};

export const PortfolioProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return mergeWithDefaults(JSON.parse(raw));
      }
    } catch (e) {
      console.error('Failed to load saved portfolio data:', e);
    }
    return DATA;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    fetch('/portfolioData.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((remote) => {
        if (remote && !localStorage.getItem(STORAGE_KEY)) {
          setData(mergeWithDefaults(remote));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const updateData = (updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        const serializable = {
          ...next,
          contacts: next.contacts.map(({ label, url }) => ({ label, url })),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
      } catch (e) {
        console.error('Failed to save portfolio data:', e);
      }
      return next;
    });
  };

  const resetData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setData(DATA);
  };

  return (
    <PortfolioContext.Provider value={{ data, updateData, resetData, isAdminOpen, setIsAdminOpen }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
};
