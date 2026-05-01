import { useState } from "react";
import { useSearch } from "../features/searchMeals/useSearch";

function Search() {
  const [query, setQuery] = useState("");

  const { searchResult, isLoading, isError, error } = useSearch(query);

  return (
    <div>
      {/* Input */}
      <input
        type="text"
        placeholder="Search for a meal..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {/* Loading */}
      {isLoading && <p>Loading...</p>}

      {/* Error */}
      {isError && <p>{error?.message || "Something went wrong"}</p>}

      {/* Results */}
      {!isLoading && searchResult?.length > 0 && (
        <div>
          {searchResult.map((meal) => (
            <div key={meal.idMeal}>
              <img src={meal.strMealThumb} alt={meal.strMeal} width="150" />

              <h3>{meal.strMeal}</h3>

              <p>
                Category: <span>{meal.strCategory}</span>
              </p>

              <p>
                Area: <span>{meal.strArea}</span>
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && query && searchResult?.length === 0 && (
        <p>No meals found</p>
      )}
    </div>
  );
}

export default Search;
