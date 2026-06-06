import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import CocktailList from "./components/CocktailList";
import AddCocktail from "./components/AddCocktail";
import EditCocktail from "./components/EditCocktail";
import Login from "./components/Login";
import Register from "./components/Register";
import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/Navbar";
import ForgotPassword from "./components/ForgotPassword";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Check if user is already logged in (token exists in localStorage)
  useEffect(() => {
    try {
      const token = localStorage.getItem("authToken");
      const userData = localStorage.getItem("user");
      if (token && userData) {
        setIsAuthenticated(true);
        setUser(JSON.parse(userData));
      }
    } catch (err) {
      console.error("Error loading user from storage:", err);
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");
      setIsAuthenticated(false);
    }
  }, []);

  const handleLoginSuccess = ({ token, user }) => {
    setIsAuthenticated(true);
    setUser(user);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <BrowserRouter>
      {isAuthenticated && <Navbar user={user} onLogout={handleLogout} />}
      <Routes>
        <Route
          path="/login"
          element={<Login onLoginSuccess={handleLoginSuccess} />}
        />
        <Route
          path="/register"
          element={<Register />}
        />
          <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />
        <Route
          path="/"
          element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <CocktailList />
            </PrivateRoute>
          }
        />
        <Route
          path="/add"
          element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <AddCocktail />
            </PrivateRoute>
          }
        />
        <Route
          path="/edit/:id"
          element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <EditCocktail />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;