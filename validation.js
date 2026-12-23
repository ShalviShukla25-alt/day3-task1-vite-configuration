/**
 * Validate a display name without accepting empty, too-short or oversized input.
 * Returns a stable object so the function is easy to test and reuse.
 */
export function validateName(value) {
  if (typeof value !== 'string') {
    return { valid: false, value: '', message: 'Please enter a valid name.' };
  }

  const cleaned = value.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return { valid: false, value: '', message: 'Name is required.' };
  }
  if (cleaned.length < 2) {
    return { valid: false, value: cleaned, message: 'Name must contain at least 2 characters.' };
  }
  if (cleaned.length > 40) {
    return { valid: false, value: cleaned, message: 'Name must be 40 characters or fewer.' };
  }
  if (!/^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(cleaned)) {
    return { valid: false, value: cleaned, message: 'Use letters, spaces, apostrophes, periods or hyphens only.' };
  }

  return { valid: true, value: cleaned, message: `Thanks, ${cleaned}! Your input is valid.` };
}