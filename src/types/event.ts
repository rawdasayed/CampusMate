export type EventCategory =
  | 'Tech'
  | 'Academic'
  | 'Cultural'
  | 'Sports'
  | 'Career';

export type College =
  | 'Faculty of Computers and Information'
  | 'Faculty of Engineering'
  | 'Faculty of Science'
  | 'Faculty of Medicine'
  | 'Faculty of Commerce'
  | 'University-Wide';

export type LocationStatus = 'verified' | 'sample-placeholder';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface CampusConfig {
  name: string;
  center: Coordinates;
  defaultZoom: number;
  locationStatus: LocationStatus;
  source: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  category: EventCategory;
  college: College;
  venueName: string;
  dateTime: string;
  organizer: string;
  description: string;
  coordinates: Coordinates;
  locationStatus: LocationStatus;
  locationNote: string;
  isDemonstrationData: true;
}

export const EVENT_CATEGORIES: readonly EventCategory[] = [
  'Tech',
  'Academic',
  'Cultural',
  'Sports',
  'Career',
] as const;

export const COLLEGES: readonly College[] = [
  'Faculty of Computers and Information',
  'Faculty of Engineering',
  'Faculty of Science',
  'Faculty of Medicine',
  'Faculty of Commerce',
  'University-Wide',
] as const;
