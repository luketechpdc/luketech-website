import Link from "next/link";
import {
  FaArrowLeftLong,
  FaArrowRightLong,
  FaCircleExclamation,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";

const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Luketech Plumbing and Drilling Company Ltd",
)}`;

export default function StaffNotFound() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#030B24] via-[#030B24] to-black/95 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-8rem] h-80 w-80 -translate-x-1/2 rounded-full bg-[#2E96A3]/10 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2E96A3]/60 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-lg px-4 pb-20 pt-28 md:px-8 md:pt-32">
        <div className="relative animate-[fadeInUp_0.5s_ease-out_both] overflow-hidden border border-white/10 bg-[#071426]/95 px-6 py-12 text-center shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] md:px-10">
          <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#2E96A3] to-transparent" />

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#2E96A3]/30 bg-[#2E96A3]/10 text-xl text-[#2E96A3]">
            <FaCircleExclamation />
          </div>

          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#2E96A3]">
            Staff verification
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            ID not recognised
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/50">
            This QR code does not match any staff record. It may be invalid, or
            the staff ID may have been revoked.
          </p>

          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#2E96A3] px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#2E96A3]/90"
            >
              Contact us
              <FaArrowRightLong className="text-xs" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 border border-white/15 px-5 py-3 text-sm font-medium text-white/75 transition-colors duration-300 hover:border-[#2E96A3] hover:text-white"
            >
              <FaArrowLeftLong className="text-xs" />
              Back to homepage
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-white/40">
            <a
              href="tel:08023431553"
              className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-white"
            >
              <FaPhone className="text-[#2E96A3]" />
              08023431553
            </a>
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
          </div>
        </div>
      </div>
    </section>
  );
}
