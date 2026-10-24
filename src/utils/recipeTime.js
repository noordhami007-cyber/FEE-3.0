export function formatCookingTime(recipe) {
  const value = recipe?.cookingTime || recipe?.time;
  if (!value || /not specified|not listed/i.test(value)) return "Not specified";

  const match = String(value).match(/(\d+(?:\.\d+)?)/);
  if (!match) return String(value);

  const roundedMinutes = Math.max(10, Math.round(Number(match[1]) / 10) * 10);
  const isApproximate = /approx/i.test(value);
  return `${roundedMinutes} min${isApproximate ? " (approx.)" : ""}`;
}
