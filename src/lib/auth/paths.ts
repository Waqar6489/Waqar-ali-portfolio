import "server-only";
import { parseAdminSegment } from "@/config/admin-route";

export function getAdminSegment(): string {
  const seg = parseAdminSegment(process.env.ADMIN_ROUTE_SEGMENT);
  if (!seg) throw new Error("ADMIN_ROUTE_SEGMENT is missing or invalid (12-64 chars: a-z, 0-9, hyphen).");
  return seg;
}
/** Public admin URL, e.g. adminPath("/faqs") -> "/<segment>/faqs" */
export const adminPath = (path = "") => `/${getAdminSegment()}${path}`;
