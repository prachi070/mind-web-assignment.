// src/utils/api.ts

const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export async function fetchWeatherData(latitude: number, longitude: number) {
  const response = await fetch(
    `${BASE_URL}?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  return response.json();
}
