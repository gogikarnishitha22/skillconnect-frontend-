import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("access"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  const login = (access, userRole) => {
    localStorage.setItem("access", access);
    localStorage.setItem("role", userRole);
    setToken(access);
    setRole(userRole);
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
