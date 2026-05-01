import { useQuery } from "@tanstack/react-query";
import { getCategories } from "./catregoriesService";

export function useCategories() {
  const {
    data: categories,
    error,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    // refetchInterval:1000*30,
    // staleTime:1000*60*5   //5min
  });
  return { categories, error, isLoading, isError };
}
