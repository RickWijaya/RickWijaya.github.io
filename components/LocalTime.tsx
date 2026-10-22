"use client";

import { useEffect, useState } from "react";

const zones = [
  { label: "Singapore", tz: "Asia/Singapore" },
  { label: "Sydney", tz: "Australia/Sydney" },
];

const fmt = (tz: string, date: Date) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(date);

export function LocalTime() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // Set on mount (not during render) so the static HTML doesn't carry a build-time clock.
    const update = () => setNow(new Date());
    update();
    const id = setInterval(update, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <p className="font-display text-5xl font-extrabold tracking-tight tabular-nums sm:text-6xl">
        {now ? fmt("Asia/Jakarta", now) : "--:--"}
      </p>
      <p className="mt-1 text-sm font-medium">in Bekasi, Indonesia (GMT+7)</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {zones.map((z) => (
          <span key={z.tz} className="rounded-full bg-navy/10 px-3 py-1 font-mono text-xs">
            {z.label} {now ? fmt(z.tz, now) : "--:--"}
          </span>
        ))}
      </div>
    </div>
  );
}
