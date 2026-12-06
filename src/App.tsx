import { useEffect, useMemo, useState } from 'react';
import { FlaskConical, MapPin } from 'lucide-react';
import { ASSIUT_UNIVERSITY_CAMPUS } from './data/campus';
import { SAMPLE_EVENTS } from './data/events';
import { useEventFilters } from './hooks/useEventFilters';
import { FilterBar } from './components/FilterBar';
import { CampusMap } from './components/CampusMap';
import { EventDetailsPanel } from './components/EventDetailsPanel';

function App() {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const {
    categoryFilter,
    collegeFilter,
    setCategoryFilter,
    setCollegeFilter,
    filteredEvents,
    hasActiveFilters,
    resetFilters,
  } = useEventFilters(SAMPLE_EVENTS);

  const selectedEvent = useMemo(
    () => filteredEvents.find((event) => event.id === selectedEventId) ?? null,
    [filteredEvents, selectedEventId]
  );

  // Clear selection if active filters hide the currently selected event.
  useEffect(() => {
    if (selectedEventId !== null && selectedEvent === null) {
      setSelectedEventId(null);
    }
  }, [selectedEventId, selectedEvent]);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-slate-50 text-slate-900">
      <header className="z-10 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2.5 shadow-xs sm:px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-base font-semibold leading-tight tracking-tight text-slate-900 sm:text-lg">
              CampusMate
            </h1>
            <p className="text-xs text-slate-600">
              Assiut University Events Map
            </p>
          </div>
        </div>

        <div
          className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-900 sm:text-xs"
          title="Events and pin coordinates are sample demonstration placeholders"
        >
          <FlaskConical
            className="h-3.5 w-3.5 shrink-0 text-amber-700"
            aria-hidden="true"
          />
          <span>
            Demo Data ({SAMPLE_EVENTS.length} sample-placeholder markers)
          </span>
        </div>
      </header>

      <FilterBar
        categoryFilter={categoryFilter}
        collegeFilter={collegeFilter}
        onCategoryChange={setCategoryFilter}
        onCollegeChange={setCollegeFilter}
        visibleCount={filteredEvents.length}
        totalCount={SAMPLE_EVENTS.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
      />

      <main className="relative flex min-h-0 flex-1 flex-col md:flex-row">
        <div className="relative min-h-0 flex-1">
          <CampusMap
            campus={ASSIUT_UNIVERSITY_CAMPUS}
            events={filteredEvents}
            selectedEventId={selectedEventId}
            onSelectEvent={setSelectedEventId}
          />
        </div>

        {selectedEvent && (
          <EventDetailsPanel
            event={selectedEvent}
            onClose={() => setSelectedEventId(null)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
