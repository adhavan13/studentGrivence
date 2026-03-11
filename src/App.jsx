import React, { useState } from "react";
import DashboardOverview from "./components/dashboard/DashboardOverview";
import DashboardLayout from "./components/layout/DashboardLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AIAssistantDashboard from "./pages/AIAssistantDashboard";
import AllGrievancesPage from "./pages/AllGrievancesPage";
import GrievanceResolutionPage from "./pages/GrievanceResolutionPage";
import LoginPage from "./pages/LoginPage";
import SubmitGrievance from "./pages/SubmitGrievance";
import TrackStatusPage from "./pages/TrackStatusPage";
import { initialAdminGrievances } from "./data/adminGrievancesData";
import { recentComplaints, sidebarItems, stats } from "./data/dashboardData";
import { adminSidebarItems } from "./data/dashboardData";
import { grievanceTrackingById } from "./data/mockGrievanceData";

function App() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Page navigation state (for logged-in users)
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [selectedGrievanceId, setSelectedGrievanceId] = useState(
    recentComplaints[0]?.id ?? "",
  );
  const [adminGrievances, setAdminGrievances] = useState(
    initialAdminGrievances,
  );
  const [selectedAdminGrievanceId, setSelectedAdminGrievanceId] = useState(
    initialAdminGrievances[0]?.id ?? "",
  );

  /**
   * Handle successful login
   * Sets user data and authentication status
   */
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
  };

  /**
   * Handle logout
   * Clears user data and returns to login page
   */
  const handleLogout = () => {
    console.log("User logged out");
    setIsAuthenticated(false);
    setUser(null);
    setCurrentPage("dashboard");
  };

  /**
   * Handle page navigation
   */
  const handleNavigate = (pageId) => {
    // Handle logout
    if (pageId === "logout") {
      handleLogout();
      return;
    }
    setCurrentPage(pageId);
  };

  const handleAdminReview = (grievanceId) => {
    setSelectedAdminGrievanceId(grievanceId);
    setCurrentPage("resolve");
  };

  const handleAdminAssign = (grievanceId) => {
    setAdminGrievances((previous) =>
      previous.map((grievance) =>
        grievance.id === grievanceId && grievance.status === "Pending"
          ? { ...grievance, status: "Assigned" }
          : grievance,
      ),
    );
    setSelectedAdminGrievanceId(grievanceId);
    setCurrentPage("resolve");
  };

  const handleAdminResolve = (grievanceId) => {
    setSelectedAdminGrievanceId(grievanceId);
    setCurrentPage("resolve");
  };

  const handleAdminUpdate = (grievanceId, updates) => {
    setAdminGrievances((previous) =>
      previous.map((grievance) =>
        grievance.id === grievanceId ? { ...grievance, ...updates } : grievance,
      ),
    );
  };

  const handleTrackComplaint = (complaintId) => {
    setSelectedGrievanceId(complaintId);
    setCurrentPage("track");
  };

  const trackableComplaints = recentComplaints.map((complaint) => ({
    ...complaint,
    ...(grievanceTrackingById[complaint.id] ?? {}),
  }));

  // If not authenticated, show login page
  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  /**
   * Render appropriate page based on current navigation state
   * Different content for student vs admin roles
   */
  const renderPage = () => {
    // Admin-specific pages
    if (user.role === "admin") {
      const selectedAdminGrievance = adminGrievances.find(
        (grievance) => grievance.id === selectedAdminGrievanceId,
      );

      switch (currentPage) {
        case "dashboard":
          return (
            <AdminDashboard
              grievances={adminGrievances}
              onReviewGrievance={handleAdminReview}
            />
          );
        case "all-grievances":
          return (
            <AllGrievancesPage
              grievances={adminGrievances}
              onViewDetails={handleAdminReview}
              onAssign={handleAdminAssign}
              onResolve={handleAdminResolve}
            />
          );
        case "ai-assistant":
          return <AIAssistantDashboard />;
        case "resolve":
          return selectedAdminGrievance ? (
            <GrievanceResolutionPage
              grievance={selectedAdminGrievance}
              onUpdate={handleAdminUpdate}
            />
          ) : (
            <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
              <p className="text-slate-600">Select a grievance to review.</p>
            </div>
          );
        case "notifications":
          return (
            <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
              <p className="text-slate-600">
                Admin notifications - Coming soon
              </p>
            </div>
          );
        case "profile":
          return (
            <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
              <p className="text-slate-600">Admin profile - Coming soon</p>
            </div>
          );
        default:
          return (
            <AdminDashboard
              grievances={adminGrievances}
              onReviewGrievance={handleAdminReview}
            />
          );
      }
    }

    // Student-specific pages
    switch (currentPage) {
      case "dashboard":
        return (
          <DashboardOverview
            stats={stats}
            complaints={recentComplaints}
            onTrackComplaint={handleTrackComplaint}
          />
        );
      case "submit":
        return <SubmitGrievance />;
      case "complaints":
        return (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
            <p className="text-slate-600">My Complaints page - Coming soon</p>
          </div>
        );
      case "track":
        return (
          <TrackStatusPage
            grievances={trackableComplaints}
            selectedGrievanceId={selectedGrievanceId}
            onSelectGrievance={setSelectedGrievanceId}
          />
        );
      case "notifications":
        return (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
            <p className="text-slate-600">Notifications page - Coming soon</p>
          </div>
        );
      case "profile":
        return (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
            <p className="text-slate-600">Profile page - Coming soon</p>
          </div>
        );
      default:
        return (
          <DashboardOverview
            stats={stats}
            complaints={recentComplaints}
            onTrackComplaint={handleTrackComplaint}
          />
        );
    }
  };

  return (
    // Main dashboard shell with navigation support
    <DashboardLayout
      sidebarItems={user.role === "admin" ? adminSidebarItems : sidebarItems}
      currentPage={currentPage}
      onNavigate={handleNavigate}
    >
      {renderPage()}
    </DashboardLayout>
  );
}

export default App;
