import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { clearSession, loadUserData, migrateLegacyUserData, readInitialUser, saveSession, saveUserData } from "./auth";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import PerfectMealPage from "./pages/PerfectMealPage";
import MealPlannerPage from "./pages/MealPlannerPage";
import IngredientsPage from "./pages/IngredientsPage";
import ShoppingListPage from "./pages/ShoppingListPage";
import CalorieTrackerPage from "./pages/CalorieTrackerPage";
import FavouritesPage from "./pages/FavouritesPage";
import SpinPage from "./pages/SpinPage";
import RecipeModal from "./components/RecipeModal";
import PlannerModal from "./components/PlannerModal";
import { DAYS, MEAL_TYPES } from "./data/mealOptions";
import "./App.css";
const API_ROOT = "https://www.themealdb.com/api/json/v1/1";
const FEATURED_AREAS = [
  { name: "Indian", count: 12 },
  { name: "Italian", count: 3 },
  { name: "American", count: 3 },
];
const HOME_RECIPE_COUNT = 18;
const DEFAULT_PERFECT_MEAL = { servings: 2, quantity: 1, duration: 30, budget: 500 };
const RECIPE_CATEGORIES = [
  "All", "Vegetarian", "Vegan", "Beef", "Breakfast", "Chicken",
  "Dessert", "Goat", "Lamb", "Miscellaneous", "Pasta", "Pork",
  "Seafood", "Side", "Starter",
];

function shuffleRecipes(recipes) {
  const shuffled = [...recipes];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function estimateCookingTime(instructions = "") {
  const durationPattern = /(\d+(?:\.\d+)?)(?:\s*-\s*(\d+(?:\.\d+)?))?\s*(hours?|hrs?|h|minutes?|mins?|seconds?|secs?)\b/gi;
  let totalMinutes = 0;
  let match;

  while ((match = durationPattern.exec(instructions)) !== null) {
    const value = match[2]
      ? (Number(match[1]) + Number(match[2])) / 2
      : Number(match[1]);
    const unit = match[3].toLowerCase();

    if (unit.startsWith("h")) totalMinutes += value * 60;
    else if (unit.startsWith("s")) totalMinutes += value / 60;
    else totalMinutes += value;
  }

  if (!totalMinutes) return "Not specified";
  const roundedMinutes = Math.max(10, Math.round(totalMinutes / 10) * 10);
  return `${roundedMinutes} min (approx.)`;
}

function findServingCount(instructions = "") {
  const match = instructions.match(/\b(?:serves?|makes)\s+(\d{1,2})\b|\b(\d{1,2})\s+servings?\b/i);
  return match ? Number(match[1] || match[2]) : null;
}

function createEmptyPlanner() {
  return DAYS.reduce((planner, day) => {
    planner[day] = {
      Breakfast: null,
      Lunch: null,
      Dinner: null,
      Snacks: null,
    };
    return planner;
  }, {});
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(readInitialUser);

  const currentPath = location.pathname.split("/")[1] || "home";
  const page = currentPath === "login" ? "home" : currentPath;
  function setPage(nextPage) {
    navigate(nextPage === "home" ? "/" : `/${nextPage}`);
  }
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const [favourites, setFavourites] = useState(() => {
    return loadUserData(user?.email, "favourites", []);
  });

  const [ingredients, setIngredients] = useState(() => {
    return loadUserData(user?.email, "ingredients", []);
  });

  const [cart, setCart] = useState(() => {
    return loadUserData(user?.email, "cart", []);
  });

  const [planner, setPlanner] = useState(() => {
    return loadUserData(user?.email, "planner", createEmptyPlanner());
  });

  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [plannerRecipe, setPlannerRecipe] = useState(null);

  const [spinRecipe, setSpinRecipe] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const spinTimer = useRef(null);

  const [apiRecipes, setApiRecipes] = useState([]);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [calorieLog, setCalorieLog] = useState(() => {
    return loadUserData(user?.email, "calorieLog", []);
  });
  const [calorieForm, setCalorieForm] = useState({ name: "", calories: "" });

  const [perfectMeal, setPerfectMeal] = useState(DEFAULT_PERFECT_MEAL);

  const [perfectResult, setPerfectResult] = useState(null);
  const [perfectRecommendations, setPerfectRecommendations] = useState([]);
  const [perfectResultIndex, setPerfectResultIndex] = useState(0);

  const [newIngredient, setNewIngredient] = useState("");

  useEffect(() => {
    saveUserData(user?.email, "favourites", favourites);
  }, [favourites, user]);

  useEffect(() => {
    saveUserData(user?.email, "ingredients", ingredients);
  }, [ingredients, user]);

  useEffect(() => {
    saveUserData(user?.email, "cart", cart);
  }, [cart, user]);

  useEffect(() => {
    saveUserData(user?.email, "planner", planner);
  }, [planner, user]);

  useEffect(() => {
    saveUserData(user?.email, "calorieLog", calorieLog);
  }, [calorieLog, user]);

  useEffect(() => {
    if (!user && location.pathname !== "/login") navigate("/login", { replace: true });
    if (user && location.pathname === "/login") navigate("/", { replace: true });
  }, [user, location.pathname, navigate]);

  useEffect(() => {
    if (!user) return;

    let cancelled = false;
    const controller = new AbortController();

    async function loadApiRecipes() {
      setApiLoading(true);
      setApiError("");

      try {
        let meals = [];

        if (activeCategory !== "All" || search.trim()) {
          const endpoint = activeCategory !== "All"
            ? `${API_ROOT}/filter.php?c=${encodeURIComponent(activeCategory)}`
            : `${API_ROOT}/search.php?s=${encodeURIComponent(search.trim())}`;
          const response = await fetch(endpoint, { signal: controller.signal });
          if (!response.ok) throw new Error("Unable to load recipes");
          const data = await response.json();
          const apiMeals = data.meals || [];
          const matchingMeals = activeCategory !== "All" && search.trim()
            ? apiMeals.filter((meal) =>
                meal.strMeal.toLowerCase().includes(search.trim().toLowerCase())
              )
            : apiMeals;
          meals = matchingMeals.slice(0, HOME_RECIPE_COUNT);
        } else {
          const mealsByArea = await Promise.all(
            FEATURED_AREAS.map(async ({ name, count }) => {
              const response = await fetch(
                `${API_ROOT}/filter.php?a=${encodeURIComponent(name)}`,
                { signal: controller.signal }
              );
              if (!response.ok) return { meals: [], count };
              const data = await response.json();
              return { meals: data.meals || [], count };
            })
          );

          const featuredMeals = mealsByArea.flatMap(({ meals: areaMeals, count }) =>
            shuffleRecipes(areaMeals).slice(0, count)
          );
          const uniqueMeals = Array.from(
            new Map(featuredMeals.map((meal) => [meal.idMeal, meal])).values()
          );
          // Fill any missing slots from these same cuisines, keeping Indian first.
          const selectedIds = new Set(uniqueMeals.map((meal) => meal.idMeal));
          const remainingMeals = mealsByArea.flatMap(({ meals: areaMeals }) =>
            shuffleRecipes(areaMeals).filter((meal) => !selectedIds.has(meal.idMeal))
          );
          meals = shuffleRecipes([
            ...uniqueMeals,
            ...remainingMeals.slice(0, HOME_RECIPE_COUNT - uniqueMeals.length),
          ]).slice(0, HOME_RECIPE_COUNT);

          if (!meals.length) {
            const randomLetter = String.fromCharCode(97 + Math.floor(Math.random() * 26));
            const response = await fetch(
              `${API_ROOT}/search.php?f=${randomLetter}`,
              { signal: controller.signal }
            );
            if (!response.ok) throw new Error("Unable to load recipes");
            const data = await response.json();
            meals = shuffleRecipes(data.meals || []).slice(0, HOME_RECIPE_COUNT);
          }
        }

        const details = await Promise.all(
          meals.map(async (meal) => {
            try {
              const response = await fetch(
                `${API_ROOT}/lookup.php?i=${meal.idMeal}`,
                { signal: controller.signal }
              );
              if (!response.ok) return null;
              const data = await response.json();
              return data.meals?.[0] || null;
            } catch (error) {
              if (error.name === "AbortError") throw error;
              return null;
            }
          })
        );

        const converted = meals.map((meal, index) => {
          const detail = details[index];
          const ingredients = [];

          if (detail) {
            for (let i = 1; i <= 20; i += 1) {
              const name = detail[`strIngredient${i}`]?.trim();
              const quantity = detail[`strMeasure${i}`]?.trim();
              if (name) ingredients.push({ name, quantity: quantity || "As needed" });
            }
          }

          return {
            id: `api-${meal.idMeal}`,
            name: detail?.strMeal || meal.strMeal,
            categories: [detail?.strCategory].filter(Boolean),
            cuisine: detail?.strArea || "International",
            cookingTime: estimateCookingTime(detail?.strInstructions),
            servings: findServingCount(detail?.strInstructions),
            image: detail?.strMealThumb || meal.strMealThumb,
            ingredients,
            instructions: detail?.strInstructions
              ? detail.strInstructions.split(/\r?\n+/).map((step) => step.trim()).filter(Boolean)
              : ["This recipe was loaded from TheMealDB."],
            apiRecipe: true,
            apiId: meal.idMeal,
          };
        });

        if (!cancelled) setApiRecipes(converted);
      } catch (error) {
        if (error.name !== "AbortError" && !cancelled) {
          setApiRecipes([]);
          setApiError("Live recipes are temporarily unavailable. Your saved recipes still work.");
        }
      } finally {
        if (!cancelled) setApiLoading(false);
      }
    }

    const requestTimer = setTimeout(loadApiRecipes, 300);

    return () => {
      cancelled = true;
      clearTimeout(requestTimer);
      controller.abort();
    };
  }, [user, search, activeCategory]);

  const allRecipes = useMemo(() => {
    return apiRecipes;
  }, [apiRecipes]);

  // Keep the filter buttons visible while a category is selected and its API
  // results are loading or displayed.
  const categories = RECIPE_CATEGORIES;

  const filteredRecipes = useMemo(() => {
    return allRecipes.filter((recipe) => {
      const matchesSearch = recipe.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        recipe.categories?.includes(activeCategory);

      return matchesSearch && matchesCategory;
    });
  }, [allRecipes, search, activeCategory]);

  function finishLogin(loggedUser) {
    // Only the account active before this update can adopt older single-user data.
    if (user?.email === loggedUser.email) migrateLegacyUserData(loggedUser.email);
    setFavourites(loadUserData(loggedUser.email, "favourites", []));
    setIngredients(loadUserData(loggedUser.email, "ingredients", []));
    setCart(loadUserData(loggedUser.email, "cart", []));
    setPlanner(loadUserData(loggedUser.email, "planner", createEmptyPlanner()));
    setCalorieLog(loadUserData(loggedUser.email, "calorieLog", []));
    saveSession(loggedUser);
    setUser(loggedUser);
    navigate("/", { replace: true });
  }

  function logout() {
    clearTimeout(spinTimer.current);
    clearSession();
    setFavourites([]);
    setIngredients([]);
    setCart([]);
    setPlanner(createEmptyPlanner());
    setCalorieLog([]);
    setSearch("");
    setActiveCategory("All");
    setSelectedRecipe(null);
    setPlannerRecipe(null);
    setSpinRecipe(null);
    setSpinning(false);
    setApiRecipes([]);
    setApiError("");
    setApiLoading(false);
    setCalorieForm({ name: "", calories: "" });
    setPerfectMeal(DEFAULT_PERFECT_MEAL);
    setPerfectResult(null);
    setPerfectRecommendations([]);
    setPerfectResultIndex(0);
    setNewIngredient("");
    setUser(null);
    navigate("/login", { replace: true });
  }

  function toggleFavourite(recipe) {
    setFavourites((current) => {
      const exists = current.some((item) => item.id === recipe.id);

      if (exists) {
        return current.filter((item) => item.id !== recipe.id);
      }

      return [...current, recipe];
    });
  }

  function isFavourite(recipe) {
    return favourites.some((item) => item.id === recipe.id);
  }

  function addIngredient() {
    const value = newIngredient.trim();

    if (!value) return;

    if (
      !ingredients.some(
        (item) => item.toLowerCase() === value.toLowerCase()
      )
    ) {
      setIngredients((current) => [...current, value]);
    }

    setNewIngredient("");
  }

  function removeIngredient(item) {
    setIngredients((current) => current.filter((x) => x !== item));
  }

  function addToCart(name, quantity = "1") {
    setCart((current) => {
      const existing = current.find(
        (item) => item.name.toLowerCase() === name.toLowerCase()
      );

      if (existing) {
        return current.map((item) =>
          item.name.toLowerCase() === name.toLowerCase()
            ? {
                ...item,
                quantity: `${item.quantity} + ${quantity}`,
              }
            : item
        );
      }

      return [
        ...current,
        {
          id: Date.now() + Math.random(),
          name,
          quantity,
        },
      ];
    });
  }

  function addRecipeIngredientsToCart(recipe) {
    if (!recipe.ingredients?.length) {
      alert("This API recipe does not have ingredient details yet.");
      return;
    }

    recipe.ingredients.forEach((ingredient) => {
      if (typeof ingredient === "string") {
        addToCart(ingredient);
      } else {
        addToCart(ingredient.name, ingredient.quantity);
      }
    });

    alert("Recipe ingredients added to your shopping cart!");
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  function openRecipe(recipe) {
    setSelectedRecipe(recipe);
  }

  function openPlanner(recipe) {
    setPlannerRecipe(recipe);
    setSelectedRecipe(null);
  }

  function addRecipeToPlanner(day, mealType) {
    if (!plannerRecipe) return;

    setPlanner((current) => ({
      ...current,
      [day]: {
        ...(current[day] || {
          Breakfast: null,
          Lunch: null,
          Dinner: null,
          Snacks: null,
        }),
        [mealType]: plannerRecipe,
      },
    }));

    setPlannerRecipe(null);
    alert(`${plannerRecipe.name} added to ${day} ${mealType}!`);
  }

  function removeFromPlanner(day, mealType) {
    setPlanner((current) => ({
      ...current,
      [day]: {
        ...(current[day] || {}),
        [mealType]: null,
      },
    }));
  }

  function spinPlate() {
    if (spinning || !allRecipes.length) return;

    setSpinning(true);
    setSpinRecipe(null);

    spinTimer.current = setTimeout(() => {
      const random =
        allRecipes[Math.floor(Math.random() * allRecipes.length)];

      setSpinRecipe(random);
      setSpinning(false);
      spinTimer.current = null;
    }, 1200);
  }

  function findPerfectMeal() {
    const duration = Number(perfectMeal.duration);
    const servings = Number(perfectMeal.servings);
    const budget = Number(perfectMeal.budget);
    const quantity = Number(perfectMeal.quantity);

    const candidates = [...allRecipes];
    const getEstimatedCost = (recipe) => {
      const ingredientCount = Math.max(1, recipe.ingredients?.length || 5);
      const listedServings = recipe.servings || 2;
      return ingredientCount * 50 * quantity * (servings / listedServings);
    };

    const scoreRecipe = (recipe) => {
      let score = 0;

      const timeText = recipe.cookingTime || recipe.time;
      const time = timeText ? parseInt(timeText, 10) : null;

      if (time !== null && !Number.isNaN(time)) {
        score += time <= duration
          ? 6
          : Math.max(-6, 6 - (time - duration) / 10);
      } else {
        score -= 1;
      }

      if (recipe.servings) {
        score += Math.max(-5, 5 - Math.abs(Number(recipe.servings) - servings));
      } else {
        score -= 1;
      }

      const estimatedCost = getEstimatedCost(recipe);
      score += estimatedCost <= budget
        ? 4
        : Math.max(-8, 4 - (estimatedCost - budget) / 50);

      if (recipe.categories?.includes("Healthy")) score += 1;
      if (recipe.categories?.includes("Quick")) score += 1;

      return score;
    };

    const sorted = candidates.sort((a, b) => scoreRecipe(b) - scoreRecipe(a));
    setPerfectRecommendations(sorted);
    setPerfectResultIndex(0);
    setPerfectResult(sorted[0] || null);
  }

  function findAnotherPerfectMeal() {
    if (perfectRecommendations.length < 2) return;
    const nextIndex = (perfectResultIndex + 1) % perfectRecommendations.length;
    setPerfectResultIndex(nextIndex);
    setPerfectResult(perfectRecommendations[nextIndex]);
  }

  function addCalorieEntry(event) {
    event.preventDefault();
    const calories = Number(calorieForm.calories);
    if (!calorieForm.name.trim() || calories <= 0) return;
    setCalorieLog((items) => [...items, { id: Date.now(), name: calorieForm.name.trim(), calories, date: new Date().toLocaleDateString() }]);
    setCalorieForm({ name: "", calories: "" });
  }

  if (!user) return <LoginPage onAuthenticated={finishLogin} />;

  return (
    <div className="app">
      <header className="navbar">
        <button className="logo" onClick={() => setPage("home")}>
          <span>🍽️</span>
          <strong>Feastly</strong>
        </button>

        <nav>
          <button
            className={page === "home" ? "nav-active" : ""}
            onClick={() => setPage("home")}
          >
            Home
          </button>

          <button
            className={page === "perfect" ? "nav-active" : ""}
            onClick={() => setPage("perfect")}
          >
            ✨ Perfect Meal
          </button>

          <button
            className={page === "planner" ? "nav-active" : ""}
            onClick={() => setPage("planner")}
          >
            📅 Meal Planner
          </button>

          <button
            className={page === "ingredients" ? "nav-active" : ""}
            onClick={() => setPage("ingredients")}
          >
            🛒 My Ingredients
          </button>

          <button
            className={page === "favourites" ? "nav-active" : ""}
            onClick={() => setPage("favourites")}
          >
            ❤️ Favourites
          </button>

          <button className={page === "calories" ? "nav-active" : ""} onClick={() => setPage("calories")}>
            🔥 Calories
          </button>
        </nav>

        <div className="nav-right">
          <button className="cart-pill" onClick={() => setPage("cart")}>
            🛍️ {cart.length}
          </button>

          <div className="user-menu">
            <span className="avatar">
              {user.name?.charAt(0)?.toUpperCase()}
            </span>

            <span className="user-name">{user.name}</span>

            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      {page === "home" && <HomePage setPage={setPage} search={search} setSearch={setSearch} categories={categories} activeCategory={activeCategory} setActiveCategory={setActiveCategory} apiLoading={apiLoading} apiError={apiError} filteredRecipes={filteredRecipes} isFavourite={isFavourite} toggleFavourite={toggleFavourite} openRecipe={openRecipe} />}

      {page === "spin" && (
        <SpinPage
          recipe={spinRecipe}
          recipes={allRecipes}
          spinning={spinning}
          loading={apiLoading}
          onSpin={spinPlate}
          onOpen={openRecipe}
          onPlanner={openPlanner}
          onBack={() => setPage("home")}
        />
      )}

      {page === "perfect" && <PerfectMealPage perfectMeal={perfectMeal} setPerfectMeal={setPerfectMeal} findPerfectMeal={findPerfectMeal} findAnotherMeal={findAnotherPerfectMeal} hasAnotherRecipe={perfectRecommendations.length > 1} perfectResult={perfectResult} openRecipe={openRecipe} openPlanner={openPlanner} />}

      {page === "planner" && <MealPlannerPage DAYS={DAYS} MEAL_TYPES={MEAL_TYPES} planner={planner} removeFromPlanner={removeFromPlanner} />}

      {page === "ingredients" && <IngredientsPage newIngredient={newIngredient} setNewIngredient={setNewIngredient} addIngredient={addIngredient} ingredients={ingredients} addToCart={addToCart} removeIngredient={removeIngredient} setPage={setPage} />}

      {page === "cart" && <ShoppingListPage cart={cart} clearCart={clearCart} removeFromCart={removeFromCart} />}

      {page === "calories" && <CalorieTrackerPage calorieForm={calorieForm} setCalorieForm={setCalorieForm} addCalorieEntry={addCalorieEntry} calorieLog={calorieLog} setCalorieLog={setCalorieLog} />}

      {page === "favourites" && <FavouritesPage favourites={favourites} setPage={setPage} toggleFavourite={toggleFavourite} openRecipe={openRecipe} />}

      {!['home', 'spin', 'perfect', 'planner', 'ingredients', 'cart', 'calories', 'favourites'].includes(page) && (
        <section className="page-section"><div className="empty-state large-empty"><h1>Page not found</h1><p>This page does not exist.</p><button className="primary-btn" onClick={() => setPage("home")}>Back to recipes</button></div></section>
      )}

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          favourite={isFavourite(selectedRecipe)}
          onClose={() => setSelectedRecipe(null)}
          onFavourite={() => toggleFavourite(selectedRecipe)}
          onCart={() => addRecipeIngredientsToCart(selectedRecipe)}
          onPlanner={() => openPlanner(selectedRecipe)}
        />
      )}

      {plannerRecipe && (
        <PlannerModal
          recipe={plannerRecipe}
          onClose={() => setPlannerRecipe(null)}
          onAdd={addRecipeToPlanner}
        />
      )}
    </div>
  );
}

export default App;
