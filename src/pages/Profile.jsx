// import { useAuth } from "../context/AuthContext";
// import { logout } from "../features/auth/authService";
import { useNavigate } from "react-router-dom";
import { useAuthReducer } from "../context/AuthContextReducer";
import { useCategories } from "../features/profile/useCategories";
import AddUser from "../features/users/AddUser";

function Profile() {
  const { categories, error, isLoading, isError } = useCategories();
  const navigate = useNavigate();
  // const { logout } = useAuth();
  const { logout } = useAuthReducer();

  const handleLogout = () => {
    logout();

    // redirect to login
    // window.location.href = "/login";
    navigate("/");
  };
  if (isLoading)
    return (
      <div>
        <p>Loading......</p>
      </div>
    );
  if (isError)
    return (
      <div>
        <p>Error : {error.message}</p>
      </div>
    );
  return (
    <div>
      <h1>Welcome to your Profile</h1>
      <AddUser />
      <button onClick={() => navigate("/search")}>Search</button>
      {categories.map((category) => (
        <div key={category.idCategory}>
          <img alt={category.strCategory} src={category.strCategoryThumb} />
          <h2>{category.strCategory}</h2>
        </div>
      ))}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Profile;
