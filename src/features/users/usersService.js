import api from "../../api/api";

export const addUser = async (name) => {
  try {
    const res = await api.post("/user/add", { name });
    return res.data;
  } catch (err) {
    console.error("API ERROR:", err.response?.data || err.message);
    throw err;
  }
};
