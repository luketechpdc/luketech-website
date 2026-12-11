import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

import StaffProfile from "@/components/staff/staffProfile";
import { getImageUrl, type SanityImageSource } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { STAFF_BY_TOKEN_QUERY } from "@/sanity/lib/queries";
import {
  isStaffBadge,
  isStaffStatus,
  type StaffBadge,
  type StaffStatus,
} from "@/utils/staff";

type StaffRecord = {
  name?: string;
  staffId?: string;
  position?: string;
  status?: string;
  badge?: string;
  note?: string;
  photo?: SanityImageSource | null;
};

type StaffPageProps = {
  params: Promise<{ token: string }>;
};

const getStaffByToken = cache(async (token: string) => {
  const { data } = await sanityFetch({
    query: STAFF_BY_TOKEN_QUERY,
    params: { qrToken: token },
  });

  return (data ?? null) as StaffRecord | null;
});

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: StaffPageProps): Promise<Metadata> {
  const { token } = await params;
  const staff = await getStaffByToken(token);

  if (!staff?.name) {
    return {
      title: "Staff ID not recognised",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${staff.name} — Staff`,
    description: staff.position
      ? `${staff.position} at Luketech Plumbing and Drilling Ltd.`
      : "Luketech staff profile.",
    robots: { index: false, follow: false },
  };
}

export default async function StaffPage({ params }: StaffPageProps) {
  const { token } = await params;
  const staff = await getStaffByToken(token);

  if (!staff) {
    notFound();
  }

  const status: StaffStatus = isStaffStatus(staff.status)
    ? staff.status
    : "inactive";
  const badge: StaffBadge = isStaffBadge(staff.badge)
    ? staff.badge
    : "permanent";

  const photoUrl = staff.photo ? getImageUrl(staff.photo, 900) || null : null;

  return (
    <StaffProfile
      name={staff.name ?? "Staff member"}
      staffId={staff.staffId}
      position={staff.position ?? "Luketech staff"}
      status={status}
      badge={badge}
      note={staff.note}
      photoUrl={photoUrl}
    />
  );
}
