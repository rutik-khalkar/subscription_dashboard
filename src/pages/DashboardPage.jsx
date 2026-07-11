import React, { useEffect, useState } from "react";

import DashboardNavbar from "../components/Dashboard/DashboardNavbar";
import DashboardCards from "../components/Dashboard/DashboardCards";
import CustomerSummaryTable from "../components/Dashboard/CustomerSummaryTable";
import ChartSection from "../components/Dashboard/ChartSection";

import {
  getSubscriptionCounts,
  getCustomerSummary,
} from "../api/subscriptionApi";

const DashboardPage = () => {
  const [counts, setCounts] = useState(null);
  const [customers, setCustomers] = useState([]);

  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const [countResponse, customerResponse] = await Promise.all([
        getSubscriptionCounts(),
        getCustomerSummary(),
      ]);

      setCounts(
        countResponse.data?.[0] || {
          totalSubscriptions: 0,
          pending: 0,
          renewed: 0,
          expiringSoon: 0,
        }
      );

      setCustomers(customerResponse.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <DashboardNavbar />

      <main className="dashboard-page">
        <DashboardCards counts={counts} />

        <CustomerSummaryTable
          customers={customers.slice(0, 5)}
          totalCustomers={customers.length}
          onViewAll={() => console.log("Open Modal")}
        />

        <ChartSection />
      </main>
    </>
  );
};

export default DashboardPage;
