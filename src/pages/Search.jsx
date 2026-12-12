import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { API_KEY, BASE_URL } from "../config.js";

// Remember the last results so going "Back" from a recipe doesn't lose them.
let lastSearch = { query: "", recipes: [] };

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || lastSearch.query);
  const [recipes, setRecipes] = useState(lastSearch.recipes);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(lastSearch.recipes.length > 0);

  // fetch triggered by a user event (form submit)
  const handleSearch = async (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) {
      setError("Please type something to search for, e.g. pasta.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const url = `${BASE_URL}/recipes/complexSearch?query=${encodeURIComponent(
        q
      )}&number=12&apiKey=${API_KEY}`;
      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 401) throw new Error("Invalid API key. Check src/config.js.");
        if (response.status === 402) throw new Error("Daily API limit reached. Try again tomorrow.");
        throw new Error(`Request failed (${response.status}).`);
      }

      const data = await response.json();
      setRecipes(data.results);
      setSearched(true);
      setSearchParams({ q });
      lastSearch = { query: q, recipes: data.results };
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="card">
        <h1>Find a recipe</h1>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search recipes… (e.g. pasta, chicken curry, cake)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Searching…" : "Search"}
          </button>
        </form>
        {error && <p className="error">{error}</p>}
      </section>

      {loading && <p className="muted center">Loading recipes…</p>}

      {!loading && searched && recipes.length === 0 && !error && (
        <p className="muted center">No recipes found. Try another search.</p>
      )}

      <div className="grid">
        {recipes.map((recipe) => (
          <Link to={`/recipe/${recipe.id}`} key={recipe.id} className="recipe-card">
            <img src={recipe.image} alt={recipe.title} />
            <h3>{recipe.title}</h3>
          </Link>
        ))}
      </div>
    </>
  );
}
