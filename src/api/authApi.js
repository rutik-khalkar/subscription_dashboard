import apiClient from "./apiClient";

export const loginUser = async (usernameoremail, password) => {
  const response = await apiClient.post("/login", {
    usernameoremail,
    password,
  });

  return response.data;
};
