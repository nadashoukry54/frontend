import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addUser } from "./usersService";

export function useCreateUser() {
  const queryClient = useQueryClient();

  const { mutate: createUser, isLoading: isCreating } = useMutation({
    mutationFn: (name) => addUser(name),

    //  OPTIMISTIC UPDATE
    onMutate: async (newName) => {
      await queryClient.cancelQueries({ queryKey: ["users"] });

      const previousUsers = queryClient.getQueryData(["users"]);

      const optimisticUser = {
        id: `temp-${Date.now()}`, // temporary id
        name: newName,
      };

      queryClient.setQueryData(["users"], (old = []) => [
        ...old,
        optimisticUser,
      ]);

      return { previousUsers };
    },

    //  ERROR → rollback
    onError: (err, newName, context) => {
      alert(err.message || "Error adding user");

      if (context?.previousUsers) {
        queryClient.setQueryData(["users"], context.previousUsers);
      }
    },

    // SUCCESS
    onSuccess: () => {
      alert("User added successfully!");
    },

    //  ALWAYS → refetch real data
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return { isCreating, createUser };
}
