/**
 * Offline-first Ethiopian neighborhood & landmark gazetteer.
 * Coordinates are used strictly in volatile local computation to find the
 * nearest known area name and are NEVER displayed, stored, logged, or sent.
 */
const ETHIOPIA_PLACES = [
  { name: 'Bole Medhanialem area', city: 'Addis Ababa', lat: 8.9974, lon: 38.7892 },
  { name: 'Piassa / Arada area', city: 'Addis Ababa', lat: 9.0331, lon: 38.7501 },
  { name: 'Merkato / Addis Ketema area', city: 'Addis Ababa', lat: 9.0308, lon: 38.7369 },
  { name: 'Kazanchis area', city: 'Addis Ababa', lat: 9.0165, lon: 38.7654 },
  { name: 'Mexico Square area', city: 'Addis Ababa', lat: 9.0103, lon: 38.7445 },
  { name: 'Meskel Square area', city: 'Addis Ababa', lat: 9.0106, lon: 38.7611 },
  { name: 'Megenagna area', city: 'Addis Ababa', lat: 9.0204, lon: 38.8016 },
  { name: 'Arat Kilo area', city: 'Addis Ababa', lat: 9.0338, lon: 38.7634 },
  { name: 'Sidist Kilo area', city: 'Addis Ababa', lat: 9.0462, lon: 38.7615 },
  { name: 'Sarbet / Old Airport area', city: 'Addis Ababa', lat: 8.9983, lon: 38.7422 },
  { name: 'CMC / Ayat area', city: 'Addis Ababa', lat: 9.0217, lon: 38.8548 },
  { name: 'Lideta area', city: 'Addis Ababa', lat: 9.0145, lon: 38.7327 },
  { name: 'Kolfe Keranio area', city: 'Addis Ababa', lat: 9.0056, lon: 38.7024 },
  { name: 'Akaki Kality area', city: 'Addis Ababa', lat: 8.8955, lon: 38.7895 },
  { name: 'Central Adama area', city: 'Adama', lat: 8.5400, lon: 39.2700 },
  { name: 'Hawassa Piazza area', city: 'Hawassa', lat: 7.0504, lon: 38.4764 },
  { name: 'Bahir Dar central area', city: 'Bahir Dar', lat: 11.5936, lon: 37.3908 },
  { name: 'Gondar Piazza area', city: 'Gondar', lat: 12.6030, lon: 37.4521 },
  { name: 'Mekelle Romanat area', city: 'Mekelle', lat: 13.4967, lon: 39.4753 },
  { name: 'Dire Dawa Kezira area', city: 'Dire Dawa', lat: 9.5931, lon: 41.8661 },
  { name: 'Jimma central area', city: 'Jimma', lat: 7.6734, lon: 36.8344 },
  { name: 'Bishoftu central area', city: 'Bishoftu', lat: 8.7523, lon: 38.9785 },
];

const MAX_RELIABLE_RADIUS_KM = 15;

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Resolves coordinates locally using only the bundled static gazetteer.
 * Never returns coordinates or invents unknown landmarks.
 */
export function resolveNearbyPlaceOffline(lat, lon) {
  if (typeof lat !== 'number' || typeof lon !== 'number' || Number.isNaN(lat) || Number.isNaN(lon)) {
    return { matched: false, description: '', isApproximate: true };
  }

  let closest = null;
  let minKm = Infinity;

  for (const place of ETHIOPIA_PLACES) {
    const dist = haversineKm(lat, lon, place.lat, place.lon);
    if (dist < minKm) {
      minKm = dist;
      closest = place;
    }
  }

  if (closest && minKm <= MAX_RELIABLE_RADIUS_KM) {
    return {
      matched: true,
      description: `${closest.name}, ${closest.city}`,
      isApproximate: true,
    };
  }

  return {
    matched: false,
    description: '',
    isApproximate: true,
  };
}

/**
 * Requests the device location ONLY when explicitly triggered by the user.
 * Coordinates are discarded immediately after local lookup and never returned.
 */
export function requestApproximatePlace() {
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      resolve({ status: 'unsupported', description: '', isApproximate: true });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position?.coords?.latitude;
        const lon = position?.coords?.longitude;
        const result = resolveNearbyPlaceOffline(lat, lon);
        if (result.matched) {
          resolve({
            status: 'matched',
            description: result.description,
            isApproximate: true,
          });
        } else {
          resolve({
            status: 'outside_coverage',
            description: '',
            isApproximate: true,
          });
        }
      },
      (err) => {
        if (err && err.code === 1) {
          resolve({ status: 'denied', description: '', isApproximate: true });
        } else {
          resolve({ status: 'unavailable', description: '', isApproximate: true });
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 60000,
      }
    );
  });
}
