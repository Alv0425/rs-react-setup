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

## 2026-12-12 — Choosing saved-location state management

- **Did:** Chose `useReducer` for the saved-locations collection and per-location fetch lifecycle. No implementation yet.
- **Options considered:** `useState` or `useReducer`, considering consistency of add/remove/refetch updates, expressing each location's lifecycle, and testing update logic independently. Read Feature 4 in `docs/TASK.md` and the Basic and Advanced Hooks sections in `docs/hooks.md`.
- **Decision & justification:** `useReducer` — “In my view, it is better to use `useReducer` because it allows me to manage state transitions (`idle` → `loading` → `success` or `error`) and simplifies testing.”
- **Concepts explained:** Compared approaches for coordinating a collection with each location's fetch lifecycle.
- **TODO:** Sketch the reducer state and actions before implementation.

## 2026-12-12 — Organizing reducer and hook modules

- **Did:** Chose role-based `src/hooks/` and `src/reducers/` folders for the saved-locations hook and reducer. No files created yet.
- **Options considered:** Colocate both modules in a saved-locations feature folder, or organize them into separate folders by responsibility. Weighed consistency with the existing structure and discoverability.
- **Decision & justification:** Use role-based folders — “I think a role-based approach will fit the existing structure better and make the files easier to discover and review.”
- **Concepts explained:** Compared organizing modules by feature with organizing them by role.
- **TODO:** Sketch the hook/reducer module boundaries before creating the files.

## 2026-12-12 — Shaping reducer state and actions

- **Did:** Chose `SavedLocation[]` as the reducer state and nested action-specific payloads under `data`. No implementation yet.
- **Options considered:** Use an array directly or wrap it in an object; place action-specific fields beside `type` or under a `data` field. Weighed whether the reducer needs state beyond the locations and how consistent action shapes support type narrowing.
- **Decision & justification:** Use `SavedLocation[]` because each location has its own state and this avoids an unnecessary wrapper. Nest action data to keep action shapes consistent and make type narrowing clearer.
- **Concepts explained:** A reducer receives current state and an action and returns the next state; a discriminating `type` lets TypeScript narrow action variants.
- **TODO:** Define action variants and their data before implementing transitions.

## 2026-12-12 — Adding a clear-all action

- **Did:** Replaced the proposed `SET_LOCATIONS` action with a payload-free `CLEAR_LOCATIONS` action for the planned clear-saved-locations control. Reducer logic is not implemented yet.
- **Options considered:** Keep `SET_LOCATIONS` for full-list replacement or use an explicit clear action; whether storage initialization needs a separate action depends on the persistence flow.
- **Decision & justification:** Add `CLEAR_LOCATIONS` for the planned clear button. Deferred deciding on a storage-initialization action until the hook integration is sketched.
- **Concepts explained:** An action that needs no input data can omit the `data` field.
- **TODO:** Clarify the fetch-start action name and storage initialization action while sketching the reducer flow.

## 2026-12-12 — Separating storage from domain state

- **Did:** Chose a generic `useLocalStorage<T>` hook, separate from saved-location reducer logic. The current hook has not yet been refactored.
- **Options considered:** A reusable generic storage hook composed with domain state logic, or a saved-locations-specific hook that owns both persistence and reducer state. Weighed reuse against keeping the saved-location lifecycle encapsulated.
- **Decision & justification:** Create a generic `useLocalStorage` hook first — “I'll separate domain logic from storage effects to make it more reusable and flexible.”
- **Concepts explained:** Storage persistence and reducer state transitions have separate responsibilities.
- **TODO:** Define validation and error handling for stored JSON and localStorage read/write failures.

## 2026-12-13 — Handling invalid persisted data

- **Did:** Chose to clear invalid stored data and continue with the initial value. The recovery path still needs implementation and verification.
- **Options considered:** Preserve invalid data and expose a load error, clear it and continue, or defer the recovery behavior. Weighed data preservation against keeping the app usable.
- **Decision & justification:** Clear invalid stored data and continue with the initial value — “I think this is the more stable behavior.”
- **Concepts explained:** Parsed JSON needs runtime validation; a type assertion alone cannot verify persisted data.
- **TODO:** Validate the full `SavedLocation` shape and ensure invalid stored data is handled according to this recovery choice.

## 2026-12-13 — Preparing search-bar layout

- **Did:** Added the search-bar and units-toggler layout, search icon and spinner placeholders, responsive layout styles, units text states, and keyboard focus and button hover styling.
- **Options considered:** Layout and interaction are being implemented in separate stages; the visual layout was added first, while controlled input and loading behavior remain deferred.
- **Decision & justification:** Keep layout work separate from interactivity for now — this lets the form structure and visual states be prepared before state and submit behavior are connected.
- **Concepts explained:** Accessible checkbox and input labels, `:focus-visible` keyboard styling, hover media queries, and responsive stacking for the search controls.
- **TODO:** Connect controlled search input, form submission, loading state, location selection, and unit behavior; add component tests for the final behavior.

## 2026-12-14 — Extracting location-search logic

- **Did:** Moved location-search state and behavior out of `SearchBar` into the `useLocationSearch` custom hook, using `useDebounce` for delayed requests.
- **Options considered:** Keep the logic in the component or extract the stateful search workflow into a custom hook; weighed function size and the linter warning against keeping UI and search behavior together.
- **Decision & justification:** Extract the logic into custom hooks because the functions were getting heavy and the linter warned about their size.
- **Concepts explained:** A custom hook can group stateful behavior separately from rendering; extraction does not by itself guarantee the hook meets the function-length lint rule.
- **TODO:** Add focused tests for search behavior, ensure stale requests cannot replace newer results, and decide how to show an empty-results state.

## 2026-12-14 — Cancelling stale location searches

- **Did:** Added an `AbortController` ref to cancel the active location request when the input changes or is cleared, clean up requests when the effect ends, and prevent aborted requests from updating search state.
- **Options considered:** Cancel obsolete requests with `AbortController` or let them finish and ignore stale results; weighed preventing stale state updates and stopping unnecessary request work.
- **Decision & justification:** Use `AbortController` to manage stale data — “thinking it might be more rational decision”.
- **Concepts explained:** Effect cleanup can abort an in-flight fetch; checking the abort signal prevents its completion or error handler from updating state.
- **TODO:** Add focused tests for cancellation and stale-result behavior.

## 2026-12-15 — Building the results and refetch flow

- **Did:** Created the dashboard results layout, added a `useRefreshLocations` hook for weather refetching with `AbortController` cleanup, and updated the visited-location controls, styling, and semantics.
- **Options considered:** Keep refetch logic in the component or extract it into a custom hook; cancel obsolete requests or let them finish and ignore stale results.
- **Decision & justification:** Extract refetching into a custom hook and use `AbortController` — “for preventing stale results conflicts.”
- **Concepts explained:** An effect can coordinate refetching and abort pending requests during cleanup; separate selection, remove, and refresh controls avoid nested interactive elements.
- **TODO:** Add focused tests for the refetch lifecycle and cancellation. Stabilize the success/error callbacks passed to `useRefreshLocations` so unrelated renders do not abort and restart pending requests.

## 2026-12-15 — Choosing Error Boundary behavior

- **Did:** Kept one `ErrorBoundary` around the whole `App`; its fallback displays the error message and a Reset button, and `componentDidCatch` logs error details. Kept the test-error button in the normal app UI.
- **Options considered:** A root boundary or a narrower subtree boundary; Reset/retry, reload, or another recovery approach; detailed or generic fallback text and console logging; a test trigger in the app or a dedicated demo area. Weighed what remains available after a failure, what recovery can do, user clarity and privacy, and the task's demonstration requirement. Read `docs/README.md` → Error Boundary.
- **Decision & justification:** Keep the root boundary because “if we wrap whole app user will see fallback ui with control(button, which will reset rendering).” Keep the error message visible for now because “for now ui represents clear message”; revisit hiding details before build/deployment because “raw error data can confuse users and expose internal application structure.” Keep the test button in the UI because “placing this test button in ui follows task requirements.”
- **Concepts explained:** Reset clears the boundary's error state and tries rendering children again; it does not fix a persistent error, and remounting the whole `App` may reset its in-memory state.
- **TODO:** Add focused tests for fallback and reset behavior; revisit production error-message visibility before building and deploying.

## 2026-12-15 — Choosing dynamic SVG handling

- **Did:** Chose `vite-plugin-svg-icons` for SVG access. No plugin or imports changed yet.
- **Options considered:** Keep direct URL references, use `vite-plugin-svgr` for component imports, or use `vite-plugin-svg-icons` for sprite-based symbol access. Weighed dynamic weather-code icon selection and consistency with the existing `<svg><use href={url} /></svg>` pattern.
- **Decision & justification:** Use `vite-plugin-svg-icons` — “i will have dynamic access to svgs.”
- **Concepts explained:** A sprite plugin discovers icons during the Vite build and exposes generated symbols; runtime dynamic access still requires the complete set of symbols and a known symbol-ID naming rule. It is not as simple as runtime-loading arbitrary SVG files without configuring the symbol set.
- **TODO:** Configure the plugin and migrate icon usage only after confirming the plugin API and package compatibility with Vite 8.
