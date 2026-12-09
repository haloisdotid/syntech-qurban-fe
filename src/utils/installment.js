// Aturan yang sama dengan API: ceil(lockedPrice / months).
export function monthlyInstallment(lockedPrice, months) {
  if (!lockedPrice || !months) return null;
  return Math.ceil(lockedPrice / months);
}
