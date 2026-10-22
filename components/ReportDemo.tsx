"use client";

import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "./useInView";

// Sample numbers only; real client data never appears on the site.
const query = "SELECT Region, SUM(OrderAmt)\nFROM Erp.OrderHed\nGROUP BY Region";
const rows = [
  { region: "NSW", value: 412 },
  { region: "VIC", value: 338 },
  { region: "SG", value: 291 },
  { region: "QLD", value: 197 },
];
const max = Math.max(...rows.map((r) => r.value));
const total = rows.reduce((sum, r) => sum + r.value, 0);

export function ReportDemo({ compact = false }: { compact?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [typedState, setTyped] = useState(compact ? query.length : 0);
  const [readyState, setReady] = useState(false);
  const [kpiState, setKpi] = useState(0);
  // With reduced motion, skip straight to the finished report.
  const typed = reduced ? query.length : typedState;
  const ready = reduced ? inView : readyState;
  const kpi = reduced ? total : kpiState;

  useEffect(() => {
    if (!inView || reduced) return;
    let i = compact ? query.length : 0;
    const typer = setInterval(() => {
      i += 1;
      setTyped(i);
      if (i >= query.length) {
        clearInterval(typer);
        setTimeout(() => setReady(true), compact ? 300 : 450);
      }
    }, 28);
    return () => clearInterval(typer);
  }, [inView, compact, reduced]);

  useEffect(() => {
    if (!readyState || reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1100));
      setKpi(Math.round(total * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [readyState, reduced]);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl border border-white/10 bg-navy-2 text-white shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="ml-2 truncate font-mono text-[11px] whitespace-nowrap text-white/60">{compact ? "Sales by Region" : "SSRS · Sales by Region"}</span>
        </div>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold whitespace-nowrap transition-colors ${
            ready ? "bg-orange text-navy" : "bg-white/10 text-white/60"
          }`}
        >
          {ready ? "READY ✓" : "RUNNING…"}
        </span>
      </div>

      <div className={compact ? "p-4" : "p-5 sm:p-6"}>
        {!compact && (
          <pre className="mb-5 min-h-[4.5rem] rounded-lg bg-black/25 p-3 font-mono text-[12px] leading-relaxed whitespace-pre-wrap text-[#9db4ff]">
            {query.slice(0, typed)}
            {!ready && <span className="caret text-orange">▍</span>}
          </pre>
        )}

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-wider text-white/50 uppercase">Total orders · sample</p>
            <p className={`font-display font-extrabold tracking-tight ${compact ? "text-2xl" : "text-3xl"}`}>
              ${(kpi / 1000).toFixed(2)}M
            </p>
          </div>
          <p className="rounded-md bg-[#22c55e]/15 px-2 py-0.5 font-mono text-[11px] text-[#4ade80]">▲ 12.4%</p>
        </div>

        <div className={`mt-4 ${compact ? "space-y-2" : "space-y-2.5"}`}>
          {rows.map((row, i) => (
            <div key={row.region} className="flex items-center gap-3">
              <span className="w-8 font-mono text-[11px] text-white/60">{row.region}</span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full ${i === 0 ? "bg-orange" : "bg-blue"}`}
                  style={{
                    width: ready ? `${(row.value / max) * 100}%` : "0%",
                    transition: `width 900ms cubic-bezier(0.2,0.7,0.2,1) ${i * 120}ms`,
                  }}
                />
              </div>
              <span className="w-10 text-right font-mono text-[11px] text-white/70">{row.value}k</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
