interface WeatherParams {
  latitude: number;
  longitude: number;
  startDate: string;
  endDate: string;
  hourly: string; // e.g., temperature_2m,rain,cloudcover
}

export async function fetchWeather({
  latitude,
  longitude,
  startDate,
  endDate,
  hourly,
}: WeatherParams) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.append("latitude", latitude.toString());
  url.searchParams.append("longitude", longitude.toString());
  url.searchParams.append("start_date", startDate);
  url.searchParams.append("end_date", endDate);
  url.searchParams.append("hourly", hourly);
  url.searchParams.append("timezone", "auto");

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error("Failed to fetch weather data");

  return res.json();
}
