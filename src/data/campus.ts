import type { CampusConfig } from '../types/event';

/**
 * Verified Assiut University campus center from OpenStreetMap Nominatim
 * (OSM way/94168975: "جامعة أسيوط, شارع الروضة, أسيوط, 71516, مصر").
 */
export const ASSIUT_UNIVERSITY_CAMPUS: CampusConfig = {
  name: 'Assiut University Main Campus',
  center: {
    lat: 27.1878419,
    lng: 31.1700157,
  },
  defaultZoom: 16,
  locationStatus: 'verified',
  source: 'OpenStreetMap way/94168975 (Assiut University)',
};
