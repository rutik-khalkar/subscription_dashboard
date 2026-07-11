import apiClient from "./apiClient";

export const getSubscriptionCounts = async () => {
  const response = await apiClient.get("/subscription/dashboardCounts");
  // console.log(response);
  return response.data;
};

export const getCustomerSummary = async () => {
  const response = await apiClient.get("/subscription/customerSummary");
  console.log(response);
  return response.data;
};
