import { SearchBar } from './components/search-bar/searchbar';
import type { MeteoApiLocationData } from './types/meteo-api-interfaces';
import type { Units } from './types/saved-data-types';
import './app.css';
import { useState } from 'react';
import { ResultsSection } from './components/results-section/results-section';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const [units, setUnits] = useState<Units>('metric');
  return (
    <main>
      <section>
        <h1>Weather dashboard</h1>
        <p>Search for a city to see its current weather.</p>
      </section>
      <SearchBar
        units={units}
        onUnitChange={(newUnits) => setUnits(newUnits)}
        onSelectLocation={function (location: MeteoApiLocationData): void {
          console.log(location);
          throw new Error('Function not implemented.');
        }}
      />
      <ResultsSection />
    </main>
  );
}
