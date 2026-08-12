"use client";

import { FaLocationDot } from "react-icons/fa6";
import { useInView } from "@/hooks/useInView";

const MAPS_QUERY = encodeURIComponent(
  "Luketech Plumbing and Drilling Company Ltd"
);
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
const embedUrl = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;

const LocationSection = () => {
  const [ref, inView] = useInView(0.15);

  return (
    <section className="bg-[#030B24]">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20 lg:px-16">
        <div
          ref={ref}
          className={`grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-700 lg:grid-cols-2 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {/* Left: Map */}
          <div className="relative aspect-[4/3] min-h-[320px] w-full lg:aspect-auto">
            <iframe
              title="Luketech location on Google Maps"
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full w-full border-0"
            />

            {/* Pin icon */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="flex h-12 w-12 -translate-y-4 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur-sm">
                <FaLocationDot className="text-xl text-[#2E96A3]" />
              </div>
            </div>
          </div>

          {/* Right: Location Info — entire card clickable on mobile */}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Luketech's location in Google Maps"
            className="group flex flex-col justify-center p-8 transition-colors duration-300 hover:bg-slate-50 md:p-12 lg:p-16"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#2E96A3]/20 lg:hidden">
              <FaLocationDot className="text-lg text-[#2E96A3]" />
            </div>

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#2E96A3]">
              Our Location
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-900 md:text-3xl">
              Ogun, Nigeria
            </h2>

            <address className="mt-3 not-italic text-base leading-relaxed text-slate-500">
              Luketech Plumbing and Drilling Company Ltd
              <br />
              Obafemi Owode, Ogun State
            </address>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Visit us or get directions to our office.
            </p>

            <span className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#2E96A3]/40 bg-[#2E96A3]/10 px-5 py-3 text-sm font-semibold text-[#2E96A3] transition-all duration-300 group-hover:border-[#2E96A3] group-hover:bg-[#2E96A3] group-hover:text-white motion-reduce:transition-none">
              Get Directions
              <span className="-translate-y-px text-lg leading-none" aria-hidden="true">
                ↗
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
