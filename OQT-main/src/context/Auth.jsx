import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [tutorRefresh, setTutorRefresh] = useState(false); // trigger for tutors refresh

  const login = async (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    setUser(null);
  };

  const triggerTutorRefresh = () => {
    setTutorRefresh(prev => !prev); // flip boolean to trigger useEffect
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, tutorRefresh, triggerTutorRefresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
