import type { CampusEvent } from '../types/event';
import { ASSIUT_UNIVERSITY_CAMPUS } from './campus';

const { lat: BASE_LAT, lng: BASE_LNG } = ASSIUT_UNIVERSITY_CAMPUS.center;

const PLACEHOLDER_NOTE =
  'Sample placeholder coordinates relative to the verified campus center for prototype demonstration only; not verified real building coordinates.';

/**
 * Demonstration event dataset for the CampusMate MVP prototype.
 * All events below are sample data (not official Assiut University events),
 * and all venue coordinates are explicitly tagged as "sample-placeholder".
 */
export const SAMPLE_EVENTS: readonly CampusEvent[] = [
  {
    id: 'demo-evt-01',
    title: 'Web & Open-Source Workshop (Demo)',
    category: 'Tech',
    college: 'Faculty of Computers and Information',
    venueName: 'Sample Lecture Hall A (Placeholder)',
    dateTime: '2026-12-10 12:00 PM',
    organizer: 'Student Tech Club (Demo)',
    description:
      'Demonstration event entry illustrating a hands-on web development session for undergraduate students.',
    coordinates: {
      lat: Number((BASE_LAT + 0.0011).toFixed(6)),
      lng: Number((BASE_LNG - 0.0014).toFixed(6)),
    },
    locationStatus: 'sample-placeholder',
    locationNote: PLACEHOLDER_NOTE,
    isDemonstrationData: true,
  },
  {
    id: 'demo-evt-02',
    title: 'Sustainable Civil Design Seminar (Demo)',
    category: 'Academic',
    college: 'Faculty of Engineering',
    venueName: 'Engineering Seminar Room (Placeholder)',
    dateTime: '2026-12-11 10:30 AM',
    organizer: 'Engineering Student Society (Demo)',
    description:
      'Demonstration event entry covering sustainable infrastructure concepts and campus project showcases.',
    coordinates: {
      lat: Number((BASE_LAT - 0.0012).toFixed(6)),
      lng: Number((BASE_LNG + 0.0013).toFixed(6)),
    },
    locationStatus: 'sample-placeholder',
    locationNote: PLACEHOLDER_NOTE,
    isDemonstrationData: true,
  },
  {
    id: 'demo-evt-03',
    title: 'Upper Egypt Cultural & Poetry Evening (Demo)',
    category: 'Cultural',
    college: 'University-Wide',
    venueName: 'Central Campus Theater (Placeholder)',
    dateTime: '2026-12-12 04:00 PM',
    organizer: 'Campus Cultural Committee (Demo)',
    description:
      'Demonstration event entry featuring student poetry readings, acoustic music, and art displays.',
    coordinates: {
      lat: Number((BASE_LAT + 0.0005).toFixed(6)),
      lng: Number((BASE_LNG + 0.0008).toFixed(6)),
    },
    locationStatus: 'sample-placeholder',
    locationNote: PLACEHOLDER_NOTE,
    isDemonstrationData: true,
  },
  {
    id: 'demo-evt-04',
    title: 'Inter-Faculty Five-a-Side Cup (Demo)',
    category: 'Sports',
    college: 'University-Wide',
    venueName: 'Campus Sports Ground (Placeholder)',
    dateTime: '2026-12-13 02:00 PM',
    organizer: 'University Sports Union (Demo)',
    description:
      'Demonstration event entry for a friendly student football tournament across Assiut University faculties.',
    coordinates: {
      lat: Number((BASE_LAT - 0.0016).toFixed(6)),
      lng: Number((BASE_LNG - 0.0011).toFixed(6)),
    },
    locationStatus: 'sample-placeholder',
    locationNote: PLACEHOLDER_NOTE,
    isDemonstrationData: true,
  },
  {
    id: 'demo-evt-05',
    title: 'Biomedical Research Colloquium (Demo)',
    category: 'Academic',
    college: 'Faculty of Medicine',
    venueName: 'Medical Auditorium (Placeholder)',
    dateTime: '2026-12-14 11:00 AM',
    organizer: 'Medical Research Club (Demo)',
    description:
      'Demonstration event entry highlighting undergraduate research posters and clinical methodology talks.',
    coordinates: {
      lat: Number((BASE_LAT + 0.0015).toFixed(6)),
      lng: Number((BASE_LNG + 0.0017).toFixed(6)),
    },
    locationStatus: 'sample-placeholder',
    locationNote: PLACEHOLDER_NOTE,
    isDemonstrationData: true,
  },
  {
    id: 'demo-evt-06',
    title: 'CV Clinic & Internship Readiness Day (Demo)',
    category: 'Career',
    college: 'Faculty of Commerce',
    venueName: 'Career Center Hall (Placeholder)',
    dateTime: '2026-12-15 01:00 PM',
    organizer: 'Campus Career Hub (Demo)',
    description:
      'Demonstration event entry offering resume reviews, interview tips, and summer internship guidance.',
    coordinates: {
      lat: Number((BASE_LAT - 0.0007).toFixed(6)),
      lng: Number((BASE_LNG - 0.002).toFixed(6)),
    },
    locationStatus: 'sample-placeholder',
    locationNote: PLACEHOLDER_NOTE,
    isDemonstrationData: true,
  },
  {
    id: 'demo-evt-07',
    title: 'Applied Physics & Lab Safety Intro (Demo)',
    category: 'Tech',
    college: 'Faculty of Science',
    venueName: 'Science Lab Wing (Placeholder)',
    dateTime: '2026-12-16 09:30 AM',
    organizer: 'Science Innovation Group (Demo)',
    description:
      'Demonstration event entry introducing instrumentation tools and lab safety practices for new students.',
    coordinates: {
      lat: Number((BASE_LAT + 0.0008).toFixed(6)),
      lng: Number((BASE_LNG - 0.0004).toFixed(6)),
    },
    locationStatus: 'sample-placeholder',
    locationNote: PLACEHOLDER_NOTE,
    isDemonstrationData: true,
  },
];
