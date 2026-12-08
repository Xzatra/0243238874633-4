export const footprintLocations = [
  { id: "kettering", name: "Kettering", country: "Australia", lat: -43.125, lng: 147.248, zoom: 9 },
  { id: "stuart-island", name: "Stuart Island", country: "New Zealand", lat: -47, lng: 167.85, zoom: 7 },
  { id: "north-island", name: "North Island", country: "New Zealand", lat: -38.5, lng: 175.5, zoom: 6 },
  { id: "south-island", name: "South Island", country: "New Zealand", lat: -43.5, lng: 171, zoom: 6 },
  { id: "haiphong", name: "Haiphong", country: "Vietnam", lat: 20.8449, lng: 106.6881, zoom: 9 },
  { id: "dubai", name: "Dubai", country: "United Arab Emirates", lat: 25.2048, lng: 55.2708, zoom: 8 },
  { id: "british-columbia", name: "British Columbia", country: "Canada", lat: 53.7, lng: -127.65, zoom: 5 },
] as const;

export type FootprintLocation = (typeof footprintLocations)[number];

export type FootprintCountry = {
  country: string;
  focusId: string;
  focusZoom: number;
  placeCount: number;
};

// Countries are what the site lists; individual places stay in the roster only as
// map pin positions. Each country focuses the map on the place nearest its own
// centre, at a zoom wide enough to hold every pin in that country.
const distanceToCentre = (
  place: { lat: number; lng: number },
  centre: { lat: number; lng: number },
) => Math.hypot(place.lat - centre.lat, place.lng - centre.lng);

export const footprintCountries: FootprintCountry[] = Array.from(
  new Set(footprintLocations.map((location) => location.country)),
).map((country) => {
  const places = footprintLocations.filter((location) => location.country === country);
  const centre = {
    lat: places.reduce((sum, place) => sum + place.lat, 0) / places.length,
    lng: places.reduce((sum, place) => sum + place.lng, 0) / places.length,
  };
  const focus = places.reduce((closest, place) =>
    distanceToCentre(place, centre) < distanceToCentre(closest, centre) ? place : closest,
  );
  return {
    country,
    focusId: focus.id,
    focusZoom: Math.min(...places.map((place) => place.zoom)),
    placeCount: places.length,
  };
});

export const focusZoomById: Record<string, number> = Object.fromEntries(
  footprintCountries.map((region) => [region.focusId, region.focusZoom]),
);
