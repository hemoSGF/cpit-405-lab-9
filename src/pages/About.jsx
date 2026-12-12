import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="card">
      <h1>About</h1>
      <p>
        Recipe Finder is a React app built for <strong>CPIT-405 Lab 9</strong>{" "}
        at King Abdulaziz University. Search for any dish and see its
        ingredients, step-by-step instructions, and a photo, using the free{" "}
        <a href="https://spoonacular.com/food-api" target="_blank" rel="noreferrer">
          Spoonacular API
        </a>
        .
      </p>

      <h2>What it demonstrates</h2>
      <ul>
        <li>
          <code>useState</code> for the search text, results, loading and
          error states.
        </li>
        <li>
          <code>fetch</code> on a user event: the search form calls{" "}
          <code>recipes/complexSearch</code> when submitted.
        </li>
        <li>
          <code>fetch</code> on load with <code>useEffect</code>: the details
          page calls <code>recipes/&#123;id&#125;/information</code> when it opens.
        </li>
        <li>
          React Router for the Search, Recipe and About pages, using{" "}
          <code>useParams</code> and <code>useNavigate</code>.
        </li>
      </ul>

      <Link to="/" className="button-link">
        ← Start searching
      </Link>
    </section>
  );
}
