import Link from "next/link";
import { FaArrowLeftLong } from "react-icons/fa6";

export default function StaffNotFound() {
  return (
    <div className="min-h-screen bg-[#030B24] px-4 pb-20 pt-32 text-white md:px-8">
      <div className="mx-auto max-w-lg animate-[fadeInUp_0.5s_ease-out_both] border border-white/10 bg-[#071426] px-6 py-12 text-center md:px-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#2E96A3]">
          Staff verification
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          ID not recognised
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/50">
          This QR code does not match any staff record. It may be invalid, or
          the staff ID may have been revoked.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 border border-white/15 px-5 py-3 text-sm font-medium text-white/75 transition-colors duration-300 hover:border-[#2E96A3] hover:text-white"
        >
          <FaArrowLeftLong className="text-xs" />
          Back to homepage
        </Link>
      </div>
    </div>
  );
}
