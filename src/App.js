import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./theme/ThemeContext";
import DashboardLayout from "./layout/DashboardLayout";
import CreateAccount from "./pages/CreateAccount";
import Dashboard from "./pages/Dashboard";
import Discover from "./pages/Discover";
import Downloads from "./pages/Downloads";
import Funds from "./pages/Funds";
import HelpCenter from "./pages/HelpCenter";
import Partnership from "./pages/Partnership";
import Profile from "./pages/Profile";
import SignIn from "./pages/SignIn";
import Social from "./pages/Social";
import Transactions from "./pages/Transactions";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="discover" element={<Discover />} />
            <Route path="funds" element={<Funds />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="partnership" element={<Partnership />} />
            <Route path="social" element={<Social />} />
            <Route path="profile" element={<Profile />} />
            <Route path="downloads" element={<Downloads />} />
            <Route path="help" element={<HelpCenter />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
