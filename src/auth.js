const ACCOUNTS_KEY = "recipeAccounts";
const SESSION_KEY = "recipeUser";
const LEGACY_DATA_KEYS = {
  favourites: "favourites",
  ingredients: "myIngredients",
  cart: "shoppingCart",
  planner: "mealPlanner",
  calorieLog: "calorieLog",
};

function userDataKey(email, field) {
  return `feastly:${encodeURIComponent(email)}:${field}`;
}

export function loadUserData(email, field, fallback) {
  if (!email) return fallback;
  try {
    const saved = localStorage.getItem(userDataKey(email, field));
    return saved === null ? fallback : JSON.parse(saved);
  } catch {
    return fallback;
  }
}

export function saveUserData(email, field, value) {
  if (!email) return;
  try {
    localStorage.setItem(userDataKey(email, field), JSON.stringify(value));
  } catch {
    // Keep the app usable if browser storage is unavailable.
  }
}

export function migrateLegacyUserData(email) {
  if (!email) return;
  const migrationKey = `feastly:migrated:${encodeURIComponent(email)}`;
  if (localStorage.getItem(migrationKey)) return;

  Object.entries(LEGACY_DATA_KEYS).forEach(([field, oldKey]) => {
    const newKey = userDataKey(email, field);
    if (!localStorage.getItem(newKey)) {
      const oldValue = localStorage.getItem(oldKey);
      if (oldValue !== null) localStorage.setItem(newKey, oldValue);
    }
  });
  localStorage.setItem(migrationKey, "true");
}

export function readInitialUser() {
  const user = readSession();
  if (user) {
    try {
      migrateLegacyUserData(user.email);
    } catch {
      // Account data can still load if legacy storage cannot be migrated.
    }
  }
  return user;
}

function readAccounts() {
  try {
    const accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "{}");
    return accounts && typeof accounts === "object" ? accounts : {};
  } catch { return {}; }
}

export function createAccount({ name, email, password }) {
  const cleanEmail = email.trim().toLowerCase();
  const accounts = readAccounts();
  if (!cleanEmail.includes("@")) return { ok: false, message: "Enter a valid email address." };
  if (password.length < 6) return { ok: false, message: "Use a password with at least 6 characters." };
  if (accounts[cleanEmail]) return { ok: false, message: "This email already has an account. Please log in." };
  accounts[cleanEmail] = { name: name.trim() || "Food Explorer", password };
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  return { ok: true, email: cleanEmail };
}

export function checkCredentials({ email, password }) {
  const cleanEmail = email.trim().toLowerCase();
  const account = readAccounts()[cleanEmail];
  if (!account || account.password !== password) {
    return { ok: false, message: "Email or password is incorrect. Check your details or create an account." };
  }
  return { ok: true, user: { name: account.name, email: cleanEmail } };
}

export function saveSession(user) { localStorage.setItem(SESSION_KEY, JSON.stringify(user)); }
export function readSession() {
  try {
    const user = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (!user || !readAccounts()[user.email]) { localStorage.removeItem(SESSION_KEY); return null; }
    return user;
  } catch { localStorage.removeItem(SESSION_KEY); return null; }
}
export function clearSession() { localStorage.removeItem(SESSION_KEY); }
