import React, { createContext, useContext, useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { api } from "./api.js";
import Home from "./pages/Home.jsx";
import IdeaDetail from "./pages/IdeaDetail.jsx";
import CreateIdea from "./pages/CreateIdea.jsx";
import EditIdea from "./pages/EditIdea.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

export const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .me()
      .then(setUser)
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  const login = (token, userData) => {
    localStorage.setItem("token", token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/ideas/new"
          element={
            <PrivateRoute>
              <CreateIdea />
            </PrivateRoute>
          }
        />
        <Route
          path="/ideas/:id"
          element={
            <PrivateRoute>
              <IdeaDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/ideas/:id/edit"
          element={
            <PrivateRoute>
              <EditIdea />
            </PrivateRoute>
          }
        />
      </Routes>
    </AuthContext.Provider>
  );
}
