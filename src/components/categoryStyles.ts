import type { EventCategory } from '../types/event';

export interface CategoryStyle {
  pinColor: string;
  badgeClass: string;
}

export const CATEGORY_STYLES: Record<EventCategory, CategoryStyle> = {
  Tech: {
    pinColor: '#2563eb',
    badgeClass: 'border-blue-200 bg-blue-50 text-blue-800',
  },
  Academic: {
    pinColor: '#7c3aed',
    badgeClass: 'border-violet-200 bg-violet-50 text-violet-800',
  },
  Cultural: {
    pinColor: '#db2777',
    badgeClass: 'border-pink-200 bg-pink-50 text-pink-800',
  },
  Sports: {
    pinColor: '#059669',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
  Career: {
    pinColor: '#d97706',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
  },
};
