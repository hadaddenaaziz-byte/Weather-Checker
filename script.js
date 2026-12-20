const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const resultDiv = document.getElementById("weatherResult");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (!city) return;

  const apiKey = "a723476a88819c475584541278e7fc96";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const date = await response.json();
    const temp = date.main.temp;
    const description = date.weather[0].description;
    const icon = date.weather[0].icon;

    resultDiv.innerHTML = `<h2>${date.name}</h2>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}" />
    <p><strong>${temp}C</strong></p>
    <p>${description}</p>`;

    resultDiv.classList.remove("hidden");
  } catch (error) {
    resultDiv.innerHTML = `<p style="color: red;">${error.message}</p>`;
    resultDiv.classList.remove("hidden");
  }
});
