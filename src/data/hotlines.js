/**
 * Centralized Ethiopian emergency and support hotline directory.
 * All numbers carry a verification reminder because availability and local
 * routing can vary by region, carrier, and time.
 */
export const HOTLINES = [
  {
    id: 'police',
    number: '991',
    nameKey: 'hotlines.police.name',
    descriptionKey: 'hotlines.police.description',
    verificationStatus: 'verify_before_use',
    sourceReference: 'Public Ethiopian national emergency directory (verify local availability)',
  },
  {
    id: 'ambulance',
    number: '907',
    nameKey: 'hotlines.ambulance.name',
    descriptionKey: 'hotlines.ambulance.description',
    verificationStatus: 'verify_before_use',
    sourceReference: 'Ethiopian Red Cross Society public emergency directory (verify local coverage)',
  },
  {
    id: 'child',
    number: '909',
    nameKey: 'hotlines.child.name',
    descriptionKey: 'hotlines.child.description',
    verificationStatus: 'verify_before_use',
    sourceReference: 'Public child helpline listing in Ethiopia (verify operating hours)',
  },
  {
    id: 'ewla',
    number: '7711',
    nameKey: 'hotlines.ewla.name',
    descriptionKey: 'hotlines.ewla.description',
    verificationStatus: 'verify_before_use',
    sourceReference: 'Ethiopian Women Lawyers Association (EWLA) public helpline (verify active status)',
  },
  {
    id: 'fire',
    number: '939',
    nameKey: 'hotlines.fire.name',
    descriptionKey: 'hotlines.fire.description',
    verificationStatus: 'verify_before_use',
    sourceReference: 'Public Ethiopian fire and emergency services directory (verify local coverage)',
  },
];
