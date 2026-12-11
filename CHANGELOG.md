# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — Choosing temperature-unit handling

- **Did:** Chose to request metric weather data, keep cached temperatures in Celsius, and convert for display using each saved location's units. No implementation yet.
- **Options considered:** Request using the saved location's units and normalize to Celsius before saving, or always request metric and convert for display. Weighed adapter/fetch complexity and consistency with the required `weather.tempC` shape in `docs/TASK.md`.
- **Decision & justification:** Always request metric and convert for display — “i think this way i can avoid making the adapter too complex and simplify data fetching process”.
- **Concepts explained:** The search selector applies to a new search and is saved on its resulting location; refetching a saved location should use its stored units, not the current search selector. Persisted `tempC` stays Celsius.
- **TODO:** Implement and test conversion for display using each saved location's stored units.
