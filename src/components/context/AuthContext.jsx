import { getToken } from "@/utils/helpers";
import { createContext, useContext, useEffect, useState } from "react";


const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(false);

  useEffect(() => {
    setToken(getToken() ? true : false);
  }, []);

  const updateToken = () => {
    setToken(getToken() ? true : false);
  };

  return (
    <AuthContext.Provider value={{ token,setToken, updateToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
