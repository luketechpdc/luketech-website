const TOKEN_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyz";
const TOKEN_LENGTH = 24;
const FALLBACK_SITE_URL = "https://www.luketechpdc.com";

export const STAFF_STATUS_VALUES = [
  "active",
  "on_leave",
  "inactive",
  "suspended",
  "exited",
] as const;

export type StaffStatus = (typeof STAFF_STATUS_VALUES)[number];

export const STAFF_STATUS_LABELS: Record<StaffStatus, string> = {
  active: "Active",
  on_leave: "On leave",
  inactive: "Inactive",
  suspended: "Suspended",
  exited: "Exited",
};

export const STAFF_BADGE_VALUES = [
  "permanent",
  "contract",
  "casual",
  "intern",
  "volunteer",
  "visitor",
] as const;

export type StaffBadge = (typeof STAFF_BADGE_VALUES)[number];

export const STAFF_BADGE_LABELS: Record<StaffBadge, string> = {
  permanent: "Permanent staff",
  contract: "Contract staff",
  casual: "Casual worker",
  intern: "Intern",
  volunteer: "Volunteer",
  visitor: "Visitor",
};

export const STAFF_STATUS_OPTIONS = STAFF_STATUS_VALUES.map((value) => ({
  title: STAFF_STATUS_LABELS[value],
  value,
}));

export const STAFF_BADGE_OPTIONS = STAFF_BADGE_VALUES.map((value) => ({
  title: STAFF_BADGE_LABELS[value],
  value,
}));

function randomBytes(size: number): Uint8Array {
  const bytes = new Uint8Array(size);

  if (typeof globalThis.crypto?.getRandomValues === "function") {
    globalThis.crypto.getRandomValues(bytes);
    return bytes;
  }

  // Fallback for environments without the Web Crypto API.
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Math.floor(Math.random() * 256);
  }

  return bytes;
}

/**
 * Generates the opaque token that is embedded in a staff ID QR code.
 * Uses rejection sampling so every character is uniformly distributed.
 */
export function generateStaffToken(length = TOKEN_LENGTH): string {
  const usableRange =
    Math.floor(256 / TOKEN_ALPHABET.length) * TOKEN_ALPHABET.length;
  const characters: string[] = [];

  while (characters.length < length) {
    const bytes = randomBytes(length - characters.length);

    for (const byte of bytes) {
      if (byte >= usableRange) continue;
      characters.push(TOKEN_ALPHABET[byte % TOKEN_ALPHABET.length]);
      if (characters.length === length) break;
    }
  }

  return characters.join("");
}

export function getStaffProfilePath(token: string): string {
  return `/staff/${encodeURIComponent(token)}`;
}

/**
 * Builds the public URL that a staff ID QR code should point to.
 * `NEXT_PUBLIC_SITE_URL` should be set when the production domain changes;
 * otherwise the canonical Luketech domain is used so QR codes generated from
 * a local or preview Studio never encode localhost.
 */
export function getStaffProfileUrl(token: string): string {
  const path = getStaffProfilePath(token);
  const configuredBase = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

  return `${configuredBase || FALLBACK_SITE_URL}${path}`;
}

export function isStaffStatus(value: unknown): value is StaffStatus {
  return (
    typeof value === "string" &&
    (STAFF_STATUS_VALUES as readonly string[]).includes(value)
  );
}

export function isStaffBadge(value: unknown): value is StaffBadge {
  return (
    typeof value === "string" &&
    (STAFF_BADGE_VALUES as readonly string[]).includes(value)
  );
}
