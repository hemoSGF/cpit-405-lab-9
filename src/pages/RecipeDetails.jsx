import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_KEY, BASE_URL } from "../config.js";

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // fetch on component load with useEffect
  useEffect(() => {
    const controller = new AbortController();

    async function loadRecipe() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(
          `${BASE_URL}/recipes/${id}/information?apiKey=${API_KEY}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          if (response.status === 401) throw new Error("Invalid API key. Check src/config.js.");
          if (response.status === 402) throw new Error("Daily API limit reached. Try again tomorrow.");
          if (response.status === 404) throw new Error("Recipe not found.");
          throw new Error(`Request failed (${response.status}).`);
        }
        const data = await response.json();
        setRecipe(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadRecipe();
    return () => controller.abort();
  }, [id]);

  const goBack = () => navigate(-1);

  if (loading) return <p className="muted center">Loading recipe…</p>;

  if (error) {
    return (
      <section className="card">
        <p className="error">{error}</p>
        <button onClick={goBack}>← Back</button>
      </section>
    );
  }

  const steps = recipe.analyzedInstructions?.[0]?.steps || [];

  return (
    <article className="card details">
      <button className="back" onClick={goBack}>
        ← Back to results
      </button>

      <h1>{recipe.title}</h1>

      <div className="meta">
        {recipe.readyInMinutes && <span>⏱ {recipe.readyInMinutes} min</span>}
        {recipe.servings && <span>🍽 {recipe.servings} servings</span>}
        {recipe.vegetarian && <span>🥦 Vegetarian</span>}
        {recipe.glutenFree && <span>🌾 Gluten free</span>}
      </div>

      {recipe.image && (
        <img className="hero" src={recipe.image} alt={recipe.title} />
      )}

      <h2>Ingredients</h2>
      <ul className="ingredients">
        {recipe.extendedIngredients?.map((ing, i) => (
          <li key={`${ing.id}-${i}`}>{ing.original}</li>
        ))}
      </ul>

      <h2>Instructions</h2>
      {steps.length > 0 ? (
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.number}>{s.step}</li>
          ))}
        </ol>
      ) : recipe.instructions ? (
        <div
          className="instructions"
          dangerouslySetInnerHTML={{ __html: recipe.instructions }}
        />
      ) : (
        <p className="muted">No instructions provided for this recipe.</p>
      )}

      {recipe.sourceUrl && (
        <p>
          <a href={recipe.sourceUrl} target="_blank" rel="noreferrer">
            View original recipe ↗
          </a>
        </p>
      )}
    </article>
  );
}
