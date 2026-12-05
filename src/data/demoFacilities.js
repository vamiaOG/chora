/**
 * Illustrative sample support facilities only.
 * Do not represent real organizations, addresses, phone numbers, or availability.
 */
export const DEMO_FACILITIES = [
  {
    id: 'demo-fac-1',
    name: 'Selam Community Support Center',
    category: 'counseling',
    area: 'addis_ababa',
    fictionalLocation: 'Sample Street 14, Addis Ababa (Illustrative)',
    shortDescription: 'Illustrative community listening and referral center entry.',
    demoContact: '000-000-0101 (Sample number — not active)',
    services: ['Listening support', 'Safety planning info', 'Referral guide'],
    mapCoords: { x: 46, y: 42 },
    isDemo: true,
  },
  {
    id: 'demo-fac-2',
    name: 'Birhan Legal Aid Information Desk',
    category: 'legal',
    area: 'addis_ababa',
    fictionalLocation: 'Sample Avenue 8, Addis Ababa (Illustrative)',
    shortDescription: 'Illustrative legal information desk listing.',
    demoContact: '000-000-0102 (Sample number — not active)',
    services: ['Rights information', 'Document guidance'],
    mapCoords: { x: 54, y: 47 },
    isDemo: true,
  },
  {
    id: 'demo-fac-3',
    name: 'Tenaw Public Health Clinic',
    category: 'medical',
    area: 'adama',
    fictionalLocation: 'Sample Road 22, Adama (Illustrative)',
    shortDescription: 'Illustrative healthcare support listing.',
    demoContact: '000-000-0103 (Sample number — not active)',
    services: ['First-aid care', 'Medical consultation'],
    mapCoords: { x: 64, y: 56 },
    isDemo: true,
  },
  {
    id: 'demo-fac-4',
    name: 'Tsehay Safe Refuge House',
    category: 'shelter',
    area: 'hawassa',
    fictionalLocation: 'Example Lane 5, Hawassa (Illustrative)',
    shortDescription: 'Illustrative temporary shelter listing.',
    demoContact: '000-000-0104 (Sample number — not active)',
    services: ['Temporary accommodation info', 'Basic essentials'],
    mapCoords: { x: 48, y: 76 },
    isDemo: true,
  },
  {
    id: 'demo-fac-5',
    name: 'Abay Family Support Hub',
    category: 'counseling',
    area: 'bahir_dar',
    fictionalLocation: 'Sample Plaza 9, Bahir Dar (Illustrative)',
    shortDescription: 'Illustrative regional support hub listing.',
    demoContact: '000-000-0105 (Sample number — not active)',
    services: ['Peer support', 'Community referrals'],
    mapCoords: { x: 32, y: 24 },
    isDemo: true,
  },
  {
    id: 'demo-fac-6',
    name: 'Medhanit Community Health Post',
    category: 'medical',
    area: 'bahir_dar',
    fictionalLocation: 'Example Circle 3, Bahir Dar (Illustrative)',
    shortDescription: 'Illustrative community health post listing.',
    demoContact: '000-000-0106 (Sample number — not active)',
    services: ['Urgent medical triage info', 'Follow-up care info'],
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
