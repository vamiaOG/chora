/**
 * Privacy & safe device-action utilities.
 * No storage, no analytics, no telemetry, no logging of user data.
 */

export function sanitizePhoneForUri(phone) {
  if (typeof phone !== 'string') return '';
  return phone.replace(/[^\d+*#]/g, '');
}

export function buildTelUri(phone) {
  const clean = sanitizePhoneForUri(phone);
  return clean ? `tel:${clean}` : '';
}

export function buildSmsUri(phone, messageBody) {
  const clean = sanitizePhoneForUri(phone);
  if (!clean) return '';
  const encodedBody = encodeURIComponent(messageBody || '');
  return `sms:${clean}?body=${encodedBody}`;
}

export function performQuickExit(clearSessionState) {
  if (typeof clearSessionState === 'function') {
    clearSessionState();
  }
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore speech synthesis errors on exit
  }
  if (typeof window !== 'undefined') {
    window.location.replace('./neutral.html');
  }
}
