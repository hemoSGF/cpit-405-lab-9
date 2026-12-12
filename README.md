# Lab 9 – Recipe Finder (CPIT-405)

A React app to search recipes and view their ingredients, instructions and image, using the Spoonacular API.

## Setup
1. Get a free API key at https://spoonacular.com/food-api (Profile → Show API Key).
2. Paste it into `src/config.js`.

## Features / concepts
- **Search page (`/`)** – `useState` + `fetch` on form submit → `recipes/complexSearch`.
- **Recipe page (`/recipe/:id`)** – `useEffect` + `fetch` on load → `recipes/{id}/information`.
- **About page (`/about`)**.
- React Router: `Routes`, `Route`, `NavLink`, `Link`, `useParams`, `useNavigate`.

## Run locally
```bash
npm install
npm run dev
```
