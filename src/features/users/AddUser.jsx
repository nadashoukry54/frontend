import { useState } from "react";
import { useCreateUser } from "./useCreateUser";

function AddUser() {
  const [name, setName] = useState("");
  const { createUser, isCreating } = useCreateUser();

  const handleSubmit = (e) => {
    e.preventDefault();
    createUser(name);
    setName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />

      <button disabled={isCreating}>
        {isCreating ? "Adding..." : "Add User"}
      </button>
    </form>
  );
}

export default AddUser;
