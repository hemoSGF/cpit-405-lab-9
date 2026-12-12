import { Routes, Route, NavLink } from "react-router-dom";
import Search from "./pages/Search.jsx";
import RecipeDetails from "./pages/RecipeDetails.jsx";
import About from "./pages/About.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <div className="app">
      <header className="navbar">
        <span className="logo">🍲 Recipe Finder</span>
        <nav>
          <NavLink to="/" end>
            Search
          </NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Search />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="footer">
        CPIT-405 · Lab 9 · Data from Spoonacular
      </footer>
    </div>
  );
}
