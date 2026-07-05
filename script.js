document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;
  fetchRecipes(query);
});

function fetchRecipes(query) {
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (!data.meals) {
        renderResults([]);
        renderSuggestions([]);
        return;
      }
      renderResults(data.meals);
      renderSuggestions(data.meals);
    })
    .catch(err => console.error("Fetch Error:", err));
}

function renderResults(meals) {
  const container = document.getElementById("results");
  container.innerHTML = "";

  meals.forEach(meal => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
      <a href="${meal.strSource || 'https://www.youtube.com/watch?v=' + meal.strYoutube.split("v=")[1]}" target="_blank">View Recipe</a>
    `;
    container.appendChild(card);
  });
}

function renderSuggestions(meals) {
  const container = document.getElementById("suggestionCards");
  container.innerHTML = "";

  meals.slice(0, 3).forEach(meal => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
      <a href="${meal.strSource || 'https://www.youtube.com/watch?v=' + meal.strYoutube.split("v=")[1]}" target="_blank">View Recipe</a>
    `;
    container.appendChild(card);
  });
}
