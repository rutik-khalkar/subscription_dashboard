import React from "react";

const DashboardCard = ({
  title,
  value,
  description,
  icon,
  bgColor,
  iconColor,
}) => {
  return (
    <div className="dashboard-card" style={{ backgroundColor: bgColor }}>
      <div className="card-header">
        <div className="card-icon" style={{ backgroundColor: iconColor }}>
          {icon}
        </div>

        <h2>{value}</h2>
      </div>

      <h3>{title}</h3>

      <p>{description}</p>
    </div>
  );
};

export default DashboardCard;
