
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Clients from "./pages/Clients";
import Finance from "./pages/Finance";
import Hiring from "./pages/Hiring";
import Sales from "./pages/Sales";
import ClientCall from "./pages/ClientCall";
import DesignSystem from "./pages/DesignSystem";

function ProtectedPage({ role, children }) {
  if (role === "editor") {
    return <Navigate to="/projects" replace />;
  }
  return children;
}

function App() {
  const [role, setRole] = useState(
    () => localStorage.getItem("nexus-role") || "admin"
  );

  const [theme, setTheme] = useState(
    () => localStorage.getItem("nexus-theme") || "light"
  );

  const handleRoleChange = (newRole) => {
    localStorage.setItem("nexus-role", newRole);
    setRole(newRole);
  };

  const handleThemeChange = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    localStorage.setItem("nexus-theme", newTheme);
    setTheme(newTheme);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <Layout
              role={role}
              setRole={handleRoleChange}
              theme={theme}
              onThemeChange={handleThemeChange}
            />
          }
        >
          <Route
            path="/"
            element={role === "editor" ? <Navigate to="/projects" replace /> : <Home />}
          />
          <Route path="/projects" element={<Projects />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/finance" element={<ProtectedPage role={role}><Finance /></ProtectedPage>} />
          <Route path="/hiring" element={<ProtectedPage role={role}><Hiring /></ProtectedPage>} />
          <Route path="/sales" element={<ProtectedPage role={role}><Sales /></ProtectedPage>} />
          <Route path="/client-call" element={<ProtectedPage role={role}><ClientCall /></ProtectedPage>} />
          <Route path="/design-system" element={<ProtectedPage role={role}><DesignSystem /></ProtectedPage>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
