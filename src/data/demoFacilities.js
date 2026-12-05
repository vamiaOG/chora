/**
 * Fictional demonstration facilities ONLY.
 * Do not represent real organizations, addresses, phone numbers, or availability.
 */
export const DEMO_FACILITIES = [
  {
    id: 'demo-fac-1',
    name: 'Selam Community Support Center',
    category: 'counseling',
    area: 'addis_ababa',
    fictionalLocation: 'Example District 1, Sample Street 14, Addis Ababa (Fictional)',
    shortDescription: 'Fictional example of a community listening and referral center for demonstration purposes.',
    demoContact: '000-000-0101 (Demo only — not a real number)',
    services: ['Listening support (Demo)', 'Safety planning info (Demo)', 'Referral guide (Demo)'],
    mapCoords: { x: 46, y: 42 },
    isDemo: true,
  },
  {
    id: 'demo-fac-2',
    name: 'Birhan Legal Aid Information Desk',
    category: 'legal',
    area: 'addis_ababa',
    fictionalLocation: 'Example Quarter 4, Sample Avenue 8, Addis Ababa (Fictional)',
    shortDescription: 'Fictional legal information office demonstrating how legal aid listings appear in the app.',
    demoContact: '000-000-0102 (Demo only — not a real number)',
    services: ['Rights information (Demo)', 'Document guidance (Demo)'],
    mapCoords: { x: 54, y: 47 },
    isDemo: true,
  },
  {
    id: 'demo-fac-3',
    name: 'Tenaw Public Health Clinic',
    category: 'medical',
    area: 'adama',
    fictionalLocation: 'Sample Road 22, Fictional Sector B, Adama (Fictional)',
    shortDescription: 'Fictional medical care entry showing how healthcare support resources are categorized.',
    demoContact: '000-000-0103 (Demo only — not a real number)',
    services: ['First-aid care (Demo)', 'Medical consultation (Demo)'],
    mapCoords: { x: 64, y: 56 },
    isDemo: true,
  },
  {
    id: 'demo-fac-4',
    name: 'Tsehay Safe Refuge House',
    category: 'shelter',
    area: 'hawassa',
    fictionalLocation: 'Example Lane 5, Fictional Ward 3, Hawassa (Fictional)',
    shortDescription: 'Fictional temporary shelter entry used solely to demonstrate directory filtering and details.',
    demoContact: '000-000-0104 (Demo only — not a real number)',
    services: ['Temporary accommodation info (Demo)', 'Basic essentials (Demo)'],
    mapCoords: { x: 48, y: 76 },
    isDemo: true,
  },
  {
    id: 'demo-fac-5',
    name: 'Abay Family Support Hub',
    category: 'counseling',
    area: 'bahir_dar',
    fictionalLocation: 'Sample Plaza 9, Fictional Zone 2, Bahir Dar (Fictional)',
    shortDescription: 'Fictional regional support hub showing search and regional area filtering.',
    demoContact: '000-000-0105 (Demo only — not a real number)',
    services: ['Peer support (Demo)', 'Community referrals (Demo)'],
    mapCoords: { x: 32, y: 24 },
    isDemo: true,
  },
  {
    id: 'demo-fac-6',
    name: 'Medhanit Community Health Post',
    category: 'medical',
    area: 'bahir_dar',
    fictionalLocation: 'Example Circle 3, Fictional District 1, Bahir Dar (Fictional)',
    shortDescription: 'Fictional health post entry demonstrating offline directory browsing.',
    demoContact: '000-000-0106 (Demo only — not a real number)',
    services: ['Urgent medical triage info (Demo)', 'Follow-up care info (Demo)'],
    mapCoords: { x: 36, y: 29 },
    isDemo: true,
  },
];

export const DEMO_AREAS = [
  { id: 'all', labelKey: 'findHelp.areas.all' },
  { id: 'addis_ababa', labelKey: 'findHelp.areas.addis_ababa' },
  { id: 'adama', labelKey: 'findHelp.areas.adama' },
  { id: 'hawassa', labelKey: 'findHelp.areas.hawassa' },
  { id: 'bahir_dar', labelKey: 'findHelp.areas.bahir_dar' },
];

export const FACILITY_CATEGORIES = [
  { id: 'all', labelKey: 'findHelp.categories.all' },
  { id: 'counseling', labelKey: 'findHelp.categories.counseling' },
  { id: 'legal', labelKey: 'findHelp.categories.legal' },
  { id: 'medical', labelKey: 'findHelp.categories.medical' },
  { id: 'shelter', labelKey: 'findHelp.categories.shelter' },
];
