
import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api.js';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(
    () => localStorage.getItem('ph_theme') || 'dark'
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ph_theme', theme);
  }, [theme]);

  // Check the real backend session when the website opens.
  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const currentUser = await api('/auth/me');

        if (active) {
          setUser(currentUser);
        }
      } catch {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    checkSession();

    return () => {
      active = false;
    };
  }, []);

  async function login(email, password) {
    const loggedInUser = await api('/auth/login', {
      method: 'POST',
      body: { email, password }
    });

    setUser(loggedInUser);
  }

  async function register(data) {
    await api('/auth/register', {
      method: 'POST',
      body: data
    });

    await login(data.email, data.password);
  }

  async function updateProfile(data) {
    if (!user) throw new Error('You are not logged in');

    const next = { ...user, ...data };

    await api(`/students/${user.id}`, {
      method: 'PUT',
      body: next
    });

    setUser(next);
  }

  async function logout() {
    try {
      await api('/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
    }
  }

  const toggleTheme = () => {
    setTheme(t => t === 'dark' ? 'light' : 'dark');
  };

  return (
    <Ctx.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      updateProfile,
      theme,
      toggleTheme
    }}>
      {children}
    </Ctx.Provider>
  );
}
