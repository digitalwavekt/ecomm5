// shared/AuthContext.jsx — copy into each store's src/
import { createContext, useContext, useState, useEffect } from 'react';
import api from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.getMe()
        .then(({ user }) => setUser(user))
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const signup = async (mobile, password, name, email = '') => {
    const { token, user } = await api.signup({ mobile, password, name, email });
    localStorage.setItem('token', token);
    setUser(user);
    return user;
  };

  const signin = async (mobile, password) => {
    const { token, user } = await api.signin({ mobile, password });
    localStorage.setItem('token', token);
    setUser(user);
    return user;
  };

  const signout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, signin, signout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
