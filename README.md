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
- A daily calorie counter with manual meal logging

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

The app uses TheMealDB for recipe search, categories, ingredients and instructions. Spoonacular is not currently used. If TheMealDB is unavailable, the recipe page shows an error and saved planner data remains available.

The login is a classroom demonstration only: account credentials are stored in the browser's localStorage. Real account security requires a server and must not use this method for real users.

The calorie tracker records calorie values entered by the user because TheMealDB does not provide nutrition data for these recipes.


## Where the code lives

- `src/pages/LoginPage.jsx` — signup and login form with credential checks
- `src/auth.js` — saves accounts, checks login details, and manages the signed-in session
- `src/App.jsx` — shared app state, navigation, and protected app entry
- `src/pages/` — Home, Perfect Meal, Planner, Ingredients, Shopping List, Calories, Favourites, and Spin pages
- `src/components/` — reusable recipe card, recipe detail, and planner dialog
- `src/data/mealOptions.js` — planner day and meal-type lists

Signup saves the account on this browser, then asks the user to log in. Login only opens the app when the saved email and password match. Data is stored in localStorage for this classroom demo, so it is not suitable for real account security.
