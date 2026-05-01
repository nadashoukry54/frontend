import api from "../../api/api";

//login
export const login = async ({ email, password }) => {
  try {
    const res = await api.post("/user/login", { email, password });
    console.log("API RESPONSE:", res.data);
    return res.data;
  } catch (err) {
    console.error("API ERROR:", err.response?.data || err.message);
    throw err;
  }
};

export const logout = () => {
  localStorage.removeItem("token");
};
