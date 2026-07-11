import React from "react";
import DashboardCard from "./DashboardCard";

const DashboardCards = ({ counts }) => {
  return (
    <section className="dashboard-grid">
      <DashboardCard
        title="Total Subscriptions"
        value={counts.totalSubscriptions}
        description="All subscriptions"
        icon="dashboard"
        bgColor="#E3F2FD"
        iconColor="#2196F3"
      />

      <DashboardCard
        title="Pending"
        value={counts.pending}
        description="Awaiting action"
        icon="schedule"
        bgColor="#FFF3E0"
        iconColor="#FB8C00"
      />

      <DashboardCard
        title="Renewed"
        value={counts.renewed}
        description="Successfully renewed"
        icon="task_alt"
        bgColor="#E8F5E9"
        iconColor="#43A047"
      />

      <DashboardCard
        title="Expiring Soon"
        value={counts.expiringSoon}
        description="Need attention"
        icon="warning"
        bgColor="#FFEBEE"
        iconColor="#E53935"
      />
    </section>
  );
};

export default DashboardCards;
