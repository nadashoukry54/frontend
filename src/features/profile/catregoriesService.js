import axios from "axios";

export async function getCategories() {
  try {
    const res = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/categories.php",
    );
    console.log(res.data.categories);
    return res.data.categories;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
