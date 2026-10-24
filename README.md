# Feastly

A student project built with React and React Router. It uses TheMealDB for recipe data and keeps personal planning data in localStorage. Features:

- Signup and login with a protected app area
- Recipe search and category filtering
- Live recipe search and details from TheMealDB
- Recipe details with ingredients and instructions
- Favourites saved in localStorage
- Weekly meal planner
- Ingredient tracker
- Shopping cart
- Perfect-meal matching by servings, time and budget
- Spin-the-Plate random recipe picker
- A nutrition diary with Edamam estimates and manual logging

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

For a production build:

```bash
npm run build
npm run preview
```

The app uses TheMealDB for recipe search, categories, ingredients and instructions. The nutrition diary can use Edamam to estimate calories and macros from a recipe title, serving count and ingredient list. Spoonacular is not currently used. If TheMealDB is unavailable, the recipe page shows an error and saved planner data remains available.

To enable Edamam, copy `.env.example` to `.env.local`, add your Edamam App ID and App Key, and restart Vite:

```bash
cp .env.example .env.local
npm run dev
```

The nutrition form estimates a recipe, shows per-serving calories, protein, carbohydrates, fat, and available diet/health labels, then lets the user add one serving to their diary. Manual calorie logging remains available. Edamam credentials in a Vite frontend are visible in the browser, so use this setup for a classroom demo only; a deployed product should call Edamam through a server.

The login is a classroom demonstration only: account credentials are stored in the browser's localStorage. Real account security requires a server and must not use this method for real users.

The calorie tracker records values entered by the user because TheMealDB does not provide nutrition data for these recipes.


## Where the code lives

- `src/pages/LoginPage.jsx` — signup and login form with credential checks
- `src/auth.js` — saves accounts, checks login details, and manages the signed-in session
- `src/App.jsx` — shared app state, navigation, and protected app entry
- `src/pages/` — Home, Perfect Meal, Planner, Ingredients, Shopping List, Calories, Favourites, and Spin pages
- `src/components/` — reusable recipe card, recipe detail, and planner dialog
- `src/data/mealOptions.js` — planner day and meal-type lists

Signup saves the account on this browser, then asks the user to log in. Login only opens the app when the saved email and password match. Data is stored in localStorage for this classroom demo, so it is not suitable for real account security.
