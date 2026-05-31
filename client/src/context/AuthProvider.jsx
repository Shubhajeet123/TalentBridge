import { createContext, useEffect, useState } from "react";
import api from "../services/api";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // LOAD USER
  const loadUser = async () => {

    try {

      const { data } = await api.get("/auth/me");

      setUser(data.user);

    } catch (error) {

      setUser(null);

    } finally {

      setLoading(false);

    }
  };

  // LOGOUT
  const logout = async () => {

    try {

      await api.get("/auth/logout");

      setUser(null);

      localStorage.removeItem("token");

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        logout,
        loadUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;