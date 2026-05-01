import { createContext, useContext, useState } from "react";

// Create context object
const AuthContext = createContext();

//create Auth Provider

export function AuthProvider({ children }) {
  //const [token, setToken] = useState(null);
  //   setToken(token); // ONLY in memory RAM
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const login = (token) => {
    localStorage.setItem("token", token);
    setToken(token);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };
  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
//custom hook
//to get access to provider values.
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth is used outside AuthProvider!");
  }
  return context;
};
