import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import AdminDashboard from "./pages/admin/AdminDashboard";
import LoginPage from "./pages/Login";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

function AppRoutes() {
  const { isLoggedIn, loading } = useAuth();
  
  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/admin" element={isLoggedIn ? <AdminDashboard /> : <Navigate to="/login"/>} />
      </Route>
    </Routes>
  );
}

export default App;
