# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — Choosing temperature-unit handling

- **Did:** Chose to request metric weather data, keep cached temperatures in Celsius, and convert for display using each saved location's units. No implementation yet.
- **Options considered:** Request using the saved location's units and normalize to Celsius before saving, or always request metric and convert for display. Weighed adapter/fetch complexity and consistency with the required `weather.tempC` shape in `docs/TASK.md`.
- **Decision & justification:** Always request metric and convert for display — “i think this way i can avoid making the adapter too complex and simplify data fetching process”.
- **Concepts explained:** The search selector applies to a new search and is saved on its resulting location; refetching a saved location should use its stored units, not the current search selector. Persisted `tempC` stays Celsius.
- **TODO:** Implement and test conversion for display using each saved location's stored units.

## 2026-12-12 — Narrowing Open-Meteo responses

- **Did:** Added runtime type guards for geocoding errors, geocoding results, and forecast data. Normalized an omitted geocoding `results` field to an empty array.
- **Options considered:** Use type assertions or validate parsed JSON at runtime; reject a missing `results` field or treat it as no matches while validating the response metadata.
- **Decision & justification:** Use type guards “to avoid direct assertions”; accept a missing `results` field as no matches and validate the response-time field “to avoid redundant response checks.”
- **Concepts explained:** `response.ok` validates HTTP status, not the JSON body; error and success payloads need separate checks; the weather guard must validate nested fields before narrowing to the full response type.
- **TODO:** Run `pnpm format` and add focused tests for the response guards.
