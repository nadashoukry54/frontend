import { useQuery } from "@tanstack/react-query";
import { SearchAPI } from "./searchService";

export function useSearch(query) {
  const {
    data: searchResult,
    error,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["search", query],
    queryFn: () => SearchAPI(query),
  });
  return { searchResult, error, isLoading, isError };
}
