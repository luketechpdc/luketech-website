import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRightLong,
  FaCircleCheck,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";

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

const PRIMARY_PHONE = "08023431553";
const PRIMARY_PHONE_HREF = "tel:08023431553";
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Luketech Plumbing and Drilling Company Ltd",
)}`;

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
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#030B24] via-[#030B24] to-black/95 text-white">
      {/* Brand glow + top accent */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-8rem] h-80 w-80 -translate-x-1/2 rounded-full bg-[#2E96A3]/10 blur-[110px]" />
        <div className="absolute bottom-[-6rem] right-[-4rem] h-72 w-72 rounded-full bg-[#2E96A3]/5 blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2E96A3]/60 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 pb-16 pt-24 md:px-8 md:pt-28">
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#2E96A3]/60" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/40">
            Verified staff record
          </p>
          <span className="h-px w-8 bg-[#2E96A3]/60" />
        </div>

        <article className="relative animate-[fadeInUp_0.6s_ease-out_both] overflow-hidden border border-white/10 bg-[#071426]/95 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)]">
          <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#2E96A3] to-transparent" />

          {/* Header */}
          <header className="flex items-center justify-between gap-4 border-b border-white/10 bg-white/2 px-5 py-4 md:px-7">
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
              <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
              {statusStyle.label}
            </span>
          </header>

          {/* Body */}
          <div className="grid gap-8 p-5 md:grid-cols-[240px_1fr] md:p-8">
            <div className="relative mx-auto w-full max-w-[240px] md:mx-0">
              <div
                aria-hidden
                className="absolute -left-2 -top-2 z-10 h-14 w-14 border-l-2 border-t-2 border-[#2E96A3]/50"
              />
              <div
                aria-hidden
                className="absolute -bottom-2 -right-2 z-10 h-14 w-14 border-b-2 border-r-2 border-[#2E96A3]/50"
              />

              {photoUrl ? (
                <div className="relative aspect-4/5 w-full overflow-hidden border border-white/10 bg-white/5">
                  <Image
                    src={photoUrl}
                    alt={name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 240px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/85 via-black/30 to-transparent px-3 pb-2.5 pt-10">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/55">
                      Staff ID
                    </span>
                    <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#2E96A3]">
                      {badgeLabel}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative flex aspect-4/5 w-full items-center justify-center overflow-hidden border border-white/10 bg-gradient-to-br from-[#0B1B3A] to-[#030B24] text-5xl font-semibold tracking-tight text-white/20">
                  {getInitials(name)}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-3 pb-2.5">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40">
                      Staff ID
                    </span>
                    <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#2E96A3]">
                      {badgeLabel}
                    </span>
                  </div>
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
                <span className="inline-flex items-center border border-[#2E96A3]/25 bg-[#2E96A3]/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#7FD3DD]">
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
        </article>

        {/* Found ID — contact call to action */}
        <div className="mt-6 animate-[fadeInUp_0.6s_ease-out_both] border border-[#2E96A3]/25 bg-[#2E96A3]/5 p-5 md:p-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-md">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#2E96A3]">
                Lost and found
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight">
                Found this ID without its owner?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/50">
                Please help us return it. Contact Luketech, call our office, or
                visit us at Obafemi Owode, Ogun State.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#2E96A3] px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#2E96A3]/90"
              >
                Contact us
                <FaArrowRightLong className="text-xs" />
              </Link>
              <a
                href={PRIMARY_PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 border border-white/15 px-5 py-3 text-sm font-medium text-white/75 transition-colors duration-300 hover:border-[#2E96A3] hover:text-white"
              >
                <FaPhone className="text-xs text-[#2E96A3]" />
                Call {PRIMARY_PHONE}
              </a>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#2E96A3]/15 pt-4 text-xs text-white/40">
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-white"
            >
              <FaLocationDot className="text-[#2E96A3]" />
              Obafemi Owode, Ogun State
            </a>
            <a
              href="mailto:Info@luketechpdc.com"
              className="transition-colors duration-300 hover:text-white"
            >
              Info@luketechpdc.com
            </a>
            <span className="text-white/25">
              Luketech Plumbing and Drilling Ltd
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
