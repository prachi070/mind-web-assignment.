// src/utils/meteoUtils.ts

export const getCentroid = (latlngs: { lat: number; lng: number }[]): { lat: number; lng: number } => {
  let latSum = 0, lngSum = 0;
  latlngs.forEach((point) => {
    latSum += point.lat;
    lngSum += point.lng;
  });

  return {
    lat: latSum / latlngs.length,
    lng: lngSum / latlngs.length,
  };
};

export const fetchMeteoData = async (
  lat: number,
  lon: number,
  startDate: string,
  endDate: string,
  variable: string
): Promise<number[]> => {
  const API_URL = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${startDate}&end_date=${endDate}&hourly=${variable}`;

  const response = await fetch(API_URL);
  const data = await response.json();

  return data.hourly[variable] || [];
};

export const getAverageValue = (values: number[], startHour: number, endHour: number): number => {
  const rangeValues = values.slice(startHour, endHour + 1);
  const sum = rangeValues.reduce((acc, val) => acc + val, 0);
  return rangeValues.length > 0 ? sum / rangeValues.length : 0;
};

type Rule = {
  value: string;
  operator: string;
  color: string;
};

export const getColorFromRules = (value: number, rules: Rule[]): string => {
  for (let rule of rules) {
    const numValue = parseFloat(rule.value);
    switch (rule.operator) {
      case '<':
        if (value < numValue) return rule.color;
        break;
      case '<=':
        if (value <= numValue) return rule.color;
        break;
      case '=':
        if (value === numValue) return rule.color;
        break;
      case '>=':
        if (value >= numValue) return rule.color;
        break;
      case '>':
        if (value > numValue) return rule.color;
        break;
      default:
        break;
    }
  }
  return '#ccc';
};
