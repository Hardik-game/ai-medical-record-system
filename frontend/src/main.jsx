import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { Navigate, RouterProvider, createBrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";
import ErrorBoundary from "./components/ErrorBoundary";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import UploadReports from "./pages/UploadReports";
import PredictionResults from "./pages/PredictionResults";
import QRGenerator from "./pages/QRGenerator";
import Profile from "./pages/Profile";
import Appointments from "./pages/Appointments";
import "./styles/app.css";

const QRScanner = lazy(() => import("./pages/QRScanner"));

const PageLoader = () => <div className="screen-center">Loading page...</div>;

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/login" replace /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  {
    element: <ProtectedRoute><AppLayout /></ProtectedRoute>,
    children: [
      { path: "/patient", element: <ProtectedRoute role="patient"><PatientDashboard /></ProtectedRoute> },
      { path: "/patient/upload", element: <ProtectedRoute role="patient"><UploadReports /></ProtectedRoute> },
      { path: "/patient/predict", element: <ProtectedRoute role="patient"><PredictionResults /></ProtectedRoute> },
      { path: "/patient/qr", element: <ProtectedRoute role="patient"><QRGenerator /></ProtectedRoute> },
      { path: "/patient/appointments", element: <ProtectedRoute role="patient"><Appointments /></ProtectedRoute> },
      { path: "/doctor", element: <ProtectedRoute role="doctor"><DoctorDashboard /></ProtectedRoute> },
      { path: "/doctor/scan", element: <ProtectedRoute role="doctor"><Suspense fallback={<PageLoader />}><QRScanner /></Suspense></ProtectedRoute> },
      { path: "/profile", element: <Profile /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
