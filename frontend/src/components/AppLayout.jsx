import { Activity, CalendarDays, FileUp, LayoutDashboard, LogOut, QrCode, ScanLine, UserRound } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AppLayout = () => {
  const { user, logout } = useAuth();
  const patientLinks = [
    ["/patient", LayoutDashboard, "Dashboard"],
    ["/patient/upload", FileUp, "Reports"],
    ["/patient/predict", Activity, "Predict"],
    ["/patient/qr", QrCode, "QR Access"],
    ["/patient/appointments", CalendarDays, "Appointments"],
  ];
  const doctorLinks = [
    ["/doctor", LayoutDashboard, "Dashboard"],
    ["/doctor/scan", ScanLine, "Scan QR"],
  ];
  const links = user?.role === "doctor" ? doctorLinks : patientLinks;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">MedAI Records</div>
        <nav>
          {links.map(([to, Icon, label]) => (
            <NavLink key={to} to={to}><Icon size={18} /> {label}</NavLink>
          ))}
          <NavLink to="/profile"><UserRound size={18} /> Profile</NavLink>
        </nav>
        <button className="ghost-button" onClick={logout}><LogOut size={18} /> Logout</button>
      </aside>
      <main className="main-panel">
        <header className="topbar">
          <div>
            <span className="eyebrow">{user?.role}</span>
            <h1>{user?.name}</h1>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
