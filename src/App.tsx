import { SearchBar } from './components/search-bar/searchbar';
import type { MeteoApiLocationData } from './types/meteo-api-interfaces';
import type { SavedLocation, Units } from './types/saved-data-types';
import './app.css';
import { useState } from 'react';
import { ResultsSection } from './components/results-section/results-section';
import { useSavedLocations } from './hooks/useSavedLocations';
import { useRefreshLocations } from './hooks/useRefreshLocations';
import { formatLocationData } from './utils/response-data-adapter';
import { ErrorTestButton } from './components/error-boundary/error-button';
import 'virtual:svg-icons-register';
/**
 *  Placeholder  starting  point.
 *
 *  This  is  a  coaching  starter,  not  a  finished  app.  Do  NOT  ask  the  AI  to  fill  in
 *  the  whole  Weather  Dashboard  here  —  read  TASK.md,  plan  the  approach  with  your
 *  assistant,  and  build  it  in  small,  understood  steps.  Replace  this  component  as
 *  you  go,  and  record  each  decision  in  CHANGELOG.md.
 */
export function App() {
  const [units, setUnits] = useState<Units>('metric');
  const [activeLocationId, setActiveLocationId] = useState<string | null>(null);

  const {
    locations,
    addLocation,
    removeLocation,
    fetchWeatherStart,
    fetchWeatherSuccess,
    fetchWeatherError,
  } = useSavedLocations();

  useRefreshLocations(locations, fetchWeatherSuccess, fetchWeatherError);

  const handleRefreshLocation = (id: string) => {
    fetchWeatherStart(id);
  };

  const handleSelectLocation = (apiLocation: MeteoApiLocationData) => {
    const idStr = String(apiLocation.id);

    const newLocation: SavedLocation = formatLocationData(idStr, apiLocation, units, 'loading');

    addLocation(newLocation);
    setActiveLocationId(idStr);
  };

  return (
    <main>
      <section>
        <h1>Weather dashboard</h1>
        <p>Search for a city to see its current weather.</p>
      </section>
      <ErrorTestButton />
      <SearchBar
        units={units}
        onUnitChange={(newUnits) => setUnits(newUnits)}
        onSelectLocation={handleSelectLocation}
      />
      <ResultsSection
        locations={locations}
        activeLocationId={activeLocationId}
        onSelectActiveLocation={setActiveLocationId}
        onRemoveLocation={removeLocation}
        onRefreshLocation={handleRefreshLocation}
      />
    </main>
  );
}
