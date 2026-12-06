import { Filter, RotateCcw, SearchX } from 'lucide-react';
import { COLLEGES, EVENT_CATEGORIES } from '../types/event';
import type { CategoryFilter, CollegeFilter } from '../hooks/useEventFilters';

interface FilterBarProps {
  categoryFilter: CategoryFilter;
  collegeFilter: CollegeFilter;
  onCategoryChange: (value: CategoryFilter) => void;
  onCollegeChange: (value: CollegeFilter) => void;
  visibleCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export function FilterBar({
  categoryFilter,
  collegeFilter,
  onCategoryChange,
  onCollegeChange,
  visibleCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}: FilterBarProps) {
  return (
    <section
      aria-label="Event filters"
      className="z-10 shrink-0 border-b border-slate-200 bg-white px-3 py-2.5 sm:px-5"
    >
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="category-filter"
              className="flex shrink-0 items-center gap-1 text-xs font-medium text-slate-700"
            >
              <Filter className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>Category</span>
            </label>
            <select
              id="category-filter"
              value={categoryFilter}
              onChange={(e) =>
                onCategoryChange(e.target.value as CategoryFilter)
              }
              className="min-h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus-visible:border-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 lg:w-40"
            >
              <option value="All">All Categories</option>
              {EVENT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="college-filter"
              className="shrink-0 text-xs font-medium text-slate-700"
            >
              College
            </label>
            <select
              id="college-filter"
              value={collegeFilter}
              onChange={(e) => onCollegeChange(e.target.value as CollegeFilter)}
              className="min-h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus-visible:border-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 lg:w-64"
            >
              <option value="All">All Colleges</option>
              {COLLEGES.map((college) => (
                <option key={college} value={college}>
                  {college}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 lg:justify-end">
          <span
            aria-live="polite"
            className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
          >
            Showing {visibleCount} of {totalCount} events
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
            >
              <RotateCcw className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
              <span>Clear filters</span>
            </button>
          )}
        </div>
      </div>

      {visibleCount === 0 && (
        <div
          role="status"
          aria-live="polite"
          className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950"
        >
          <div className="flex items-center gap-2">
            <SearchX
              className="h-4 w-4 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <span>
              No sample events match the selected category and college.
            </span>
          </div>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex min-h-8 items-center gap-1 rounded-md border border-amber-300 bg-white px-2.5 py-1 font-semibold text-amber-950 transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        </div>
      )}
    </section>
  );
}
