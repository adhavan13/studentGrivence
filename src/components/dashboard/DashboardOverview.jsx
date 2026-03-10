import React from "react";
import StatCard from "./StatCard";
import RecentComplaintsTable from "./RecentComplaintsTable";

function CountIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M5 12h14M12 5v14" />
    </svg>
  );
}

function ProgressIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M12 8v4l3 3" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

function ResolvedIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

const iconMap = {
  total: <CountIcon />,
  inProgress: <ProgressIcon />,
  resolved: <ResolvedIcon />,
};

function DashboardOverview({ stats, complaints, onTrackComplaint }) {
  return (
    <div className="space-y-5 sm:space-y-6">
      {/* KPI cards for complaint metrics at a glance. */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <StatCard
            key={stat.key}
            title={stat.title}
            value={stat.value}
            trend={stat.trend}
            color={stat.color}
            icon={iconMap[stat.key]}
          />
        ))}
      </section>

      {/* Latest complaint activity table for quick status tracking. */}
      <RecentComplaintsTable
        complaints={complaints}
        onTrackComplaint={onTrackComplaint}
      />
    </div>
  );
}

export default DashboardOverview;
