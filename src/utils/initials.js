// Derive up-to-two-letter initials from a full name (e.g. "Rainiel Dejito" → "RD").
export function initialsOf(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
