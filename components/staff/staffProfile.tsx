import Image from "next/image";
import { FaCircleCheck } from "react-icons/fa6";

import {
  STAFF_BADGE_LABELS,
  type StaffBadge,
  type StaffStatus,
} from "@/utils/staff";

export type StaffProfileProps = {
  name: string;
  position: string;
  status: StaffStatus;
  badge: StaffBadge;
  note?: string;
  photoUrl?: string | null;
};

const STATUS_STYLES: Record<
  StaffStatus,
  { label: string; pill: string; dot: string; message: string; alert: string }
> = {
  active: {
    label: "Active",
    pill: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    dot: "bg-emerald-400",
    message: "This staff ID is valid and currently active.",
    alert: "",
  },
  on_leave: {
    label: "On leave",
    pill: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    dot: "bg-amber-400",
    message: "This staff member is currently on leave.",
    alert: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  },
  inactive: {
    label: "Inactive",
    pill: "border-white/15 bg-white/5 text-white/60",
    dot: "bg-white/40",
    message: "This staff ID is no longer active.",
    alert: "border-white/15 bg-white/5 text-white/60",
  },
  suspended: {
    label: "Suspended",
    pill: "border-red-400/30 bg-red-400/10 text-red-300",
    dot: "bg-red-400",
    message: "This staff ID has been suspended. Access is not authorised.",
    alert: "border-red-400/30 bg-red-400/10 text-red-200",
  },
};

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function StaffProfile({
  name,
  position,
  status,
  badge,
  note,
  photoUrl,
}: StaffProfileProps) {
  const statusStyle = STATUS_STYLES[status];
  const badgeLabel = STAFF_BADGE_LABELS[badge];
  const isActive = status === "active";

  return (
    <div className="min-h-screen bg-[#030B24] text-white">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-24 md:px-8 md:pt-32">
        <div className="animate-[fadeInUp_0.6s_ease-out_both] overflow-hidden border border-white/10 bg-[#071426] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-7">
            <div className="flex items-center gap-3">
              <Image
                src="/images/white-navbar-logo.png"
                alt="Luketech logo"
                width={48}
                height={48}
                className="h-11 w-11 object-contain"
              />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#2E96A3]">
                  Luketech
                </p>
                <p className="text-sm font-medium text-white/70">
                  Staff verification
                </p>
              </div>
            </div>
            <span
              className={`inline-flex items-center gap-2 border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${statusStyle.pill}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
              />
              {statusStyle.label}
            </span>
          </div>

          {/* Body */}
          <div className="grid gap-7 p-5 md:grid-cols-[220px_1fr] md:p-7">
            <div>
              {photoUrl ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 bg-white/5">
                  <Image
                    src={photoUrl}
                    alt={name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 220px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/5] w-full items-center justify-center border border-white/10 bg-white/[0.04] text-5xl font-semibold tracking-tight text-white/20">
                  {getInitials(name)}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#2E96A3]">
                Staff profile
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight md:text-[2.6rem]">
                {name}
              </h1>
              <p className="mt-2 text-base text-white/55 md:text-lg">
                {position}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-2 border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${statusStyle.pill}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                  />
                  {statusStyle.label}
                </span>
                <span className="inline-flex items-center border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/65">
                  {badgeLabel}
                </span>
              </div>

              {!isActive && (
                <div
                  className={`mt-5 border px-4 py-3 text-sm leading-relaxed ${statusStyle.alert}`}
                >
                  {statusStyle.message}
                </div>
              )}

              <dl className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                    Position
                  </dt>
                  <dd className="mt-1 text-sm text-white/80">{position}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                    Badge
                  </dt>
                  <dd className="mt-1 text-sm text-white/80">{badgeLabel}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                    Status
                  </dt>
                  <dd className="mt-1 text-sm text-white/80">
                    {statusStyle.label}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                    Verification
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-sm text-emerald-300">
                    <FaCircleCheck className="text-xs" />
                    Official staff ID
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {note?.trim() ? (
            <div className="border-t border-white/10 px-5 py-5 md:px-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                Note
              </p>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-white/65">
                {note}
              </p>
            </div>
          ) : null}

          {/* Footer */}
          <div className="flex flex-col gap-1.5 border-t border-white/10 bg-black/20 px-5 py-4 text-xs text-white/35 md:flex-row md:items-center md:justify-between md:px-7">
            <span>Luketech Plumbing and Drilling Ltd</span>
            <span>Scanned from an official staff ID QR code</span>
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-white/25">
          If this profile does not match the person presenting the ID, please
          contact Luketech before granting access.
        </p>
      </div>
    </div>
  );
}
