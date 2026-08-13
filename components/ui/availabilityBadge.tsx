"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/lib/client";
import { AVAILABILITY_BADGE_QUERY } from "@/sanity/lib/queries";

const DEFAULT = {
  status: "available",
  message: "Currently accepting new projects",
  responseTime: "Response time: within 24 hours.",
};

interface AvailabilityBadgeProps {
  variant?: "hero" | "contact";
}

type AvailabilityData = typeof DEFAULT;

const AvailabilityBadge = ({ variant = "hero" }: AvailabilityBadgeProps) => {
  const [data, setData] = useState<AvailabilityData>(DEFAULT);

  useEffect(() => {
    let active = true;

    client.fetch<AvailabilityData | null>(AVAILABILITY_BADGE_QUERY).then((res) => {
      if (active && res) {
        setData({ ...DEFAULT, ...res });
      }
    }).catch(() => {
      // Silently fall back to defaults on error
    });

    return () => {
      active = false;
    };
  }, []);

  const isAvailable = data.status === "available";
  const dotColor = isAvailable ? "bg-emerald-400" : "bg-amber-400";

  if (variant === "contact") {
    return (
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.15em] text-white/30">
          Current Availability
        </p>
        <div className="mt-3 flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dotColor} opacity-75`} />
            <span className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`} />
          </span>
          <span className="text-base font-semibold text-white">
            {isAvailable ? "Available for new projects" : "Not accepting new projects"}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-white/40">
          {isAvailable
            ? data.responseTime || DEFAULT.responseTime
            : "We're currently not taking on new projects. Please check back soon."}
        </p>
      </div>
    );
  }

  return (
    <div className="mb-6 inline-flex items-center gap-2.5 border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-sm">
      <span className="relative flex h-2 w-2">
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dotColor} opacity-75`} />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`} />
      </span>
      <span className="text-xs font-medium tracking-wide text-white/80 md:text-sm">
        {data.message || DEFAULT.message}
      </span>
    </div>
  );
};

export default AvailabilityBadge;
