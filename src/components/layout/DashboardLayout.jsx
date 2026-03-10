import { useState } from "react";
import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";

function DashboardLayout({ sidebarItems, children, currentPage, onNavigate }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent">
      {/* Responsive split layout: collapsible sidebar + fluid content area. */}
      <div className="relative mx-auto flex min-h-screen max-w-350 overflow-hidden rounded-none lg:rounded-4xl">
        <Sidebar
          items={sidebarItems}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          currentPage={currentPage}
          onNavigate={onNavigate}
        />

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <TopNavbar onMenuClick={() => setIsSidebarOpen(true)} />

          <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
