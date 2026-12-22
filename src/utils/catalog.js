export function isValidEmail(email) {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function wrapIndex(current, delta, length) {
  if (length <= 0) return 0;
  return (current + delta + length) % length;
}

