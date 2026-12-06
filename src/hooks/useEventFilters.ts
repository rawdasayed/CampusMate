import { useMemo, useState } from 'react';
import type { CampusEvent, College, EventCategory } from '../types/event';

export type CategoryFilter = EventCategory | 'All';
export type CollegeFilter = College | 'All';

export interface EventFiltersState {
  categoryFilter: CategoryFilter;
  collegeFilter: CollegeFilter;
  setCategoryFilter: (category: CategoryFilter) => void;
  setCollegeFilter: (college: CollegeFilter) => void;
  filteredEvents: readonly CampusEvent[];
  hasActiveFilters: boolean;
  resetFilters: () => void;
}

export function useEventFilters(
  events: readonly CampusEvent[]
): EventFiltersState {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [collegeFilter, setCollegeFilter] = useState<CollegeFilter>('All');

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory =
        categoryFilter === 'All' || event.category === categoryFilter;
      const matchesCollege =
        collegeFilter === 'All' || event.college === collegeFilter;
      return matchesCategory && matchesCollege;
    });
  }, [events, categoryFilter, collegeFilter]);

  const hasActiveFilters =
    categoryFilter !== 'All' || collegeFilter !== 'All';

  const resetFilters = () => {
    setCategoryFilter('All');
    setCollegeFilter('All');
  };

  return {
    categoryFilter,
    collegeFilter,
    setCategoryFilter,
    setCollegeFilter,
    filteredEvents,
    hasActiveFilters,
    resetFilters,
  };
}
