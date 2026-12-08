/** Pure (edge-safe) validation of the private admin URL segment. Never hardcode a value here. */
const RESERVED = new Set(["admin", "dashboard", "login", "cms", "api", "about", "services", "projects", "case-studies", "blog", "contact"]);

export function parseAdminSegment(value: string | undefined): string | null {
  if (!value || !/^[a-z0-9][a-z0-9-]{11,63}$/.test(value) || RESERVED.has(value)) return null; // 12+ chars, lowercase/digits/hyphen
  return value;
}
