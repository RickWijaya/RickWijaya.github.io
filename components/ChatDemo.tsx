"use client";

import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "./useInView";

// Illustrative conversations that show how Kathy AI answers with sources.
const conversations = [
  {
    q: "What's the return policy for opened electronics?",
    a: "Opened electronics can be returned within 14 days with a receipt, as long as all accessories are included. A 10% restocking fee applies.",
    source: "Returns_SOP.pdf · p.3",
  },
  {
    q: "How do I request stock from another store?",
    a: "Create a transfer request in the inventory app, pick the source store, and a manager approves it within 24 hours.",
    source: "Inventory_Guide.docx · §2.1",
  },
];

type Phase = "idle" | "asking" | "thinking" | "answering" | "done";

export function ChatDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [phaseState, setPhase] = useState<Phase>("idle");
  const [typedState, setTyped] = useState(0);
  const convo = conversations[index];
  // With reduced motion, show the first conversation fully answered.
  const phase: Phase = reduced ? (inView ? "done" : "idle") : phaseState;
  const typed = reduced ? convo.a.length : typedState;

  useEffect(() => {
    if (!inView || reduced) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let typer: ReturnType<typeof setInterval> | undefined;
    timers.push(
      setTimeout(() => {
        setTyped(0);
        setPhase("asking");
      }, 0),
    );
    timers.push(setTimeout(() => setPhase("thinking"), 700));
    timers.push(
      setTimeout(() => {
        setPhase("answering");
        let i = 0;
        typer = setInterval(() => {
          i += 2;
          setTyped(i);
          if (i >= convo.a.length) {
            clearInterval(typer);
            setPhase("done");
            timers.push(setTimeout(() => setIndex((n) => (n + 1) % conversations.length), 4500));
          }
        }, 22);
      }, 1900),
    );
    return () => {
      timers.forEach(clearTimeout);
      if (typer) clearInterval(typer);
    };
  }, [inView, reduced, index, convo.a.length]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-line bg-white text-ink shadow-[0_30px_80px_-30px_rgb(10_20_48/0.45)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="grid size-8 place-items-center rounded-full bg-blue font-display text-xs font-extrabold text-white">K</span>
        <div className="leading-tight">
          <p className="text-sm font-semibold">Kathy AI</p>
          <p className="text-xs text-faint">Store knowledge assistant</p>
        </div>
        <span className="ml-auto flex items-center gap-1.5 text-xs text-faint">
          <span className="size-1.5 rounded-full bg-[#22c55e]" /> Online
        </span>
      </div>

      <div className="flex min-h-[14rem] sm:min-h-[17rem] flex-col gap-3 bg-subtle p-4 sm:p-5">
        {phase !== "idle" && (
          <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-blue px-4 py-2.5 text-sm text-white">{convo.q}</p>
        )}
        {phase === "thinking" && (
          <p className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 shadow-sm">
            {[0, 150, 300].map((d) => (
              <span key={d} className="size-1.5 animate-bounce rounded-full bg-faint" style={{ animationDelay: `${d}ms` }} />
            ))}
          </p>
        )}
        {(phase === "answering" || phase === "done") && (
          <div className="max-w-[90%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm leading-relaxed shadow-sm">
            {convo.a.slice(0, typed)}
            {phase === "done" && (
              <span className="mt-2.5 flex w-fit items-center gap-1.5 rounded-md bg-orange-soft px-2 py-1 font-mono text-[11px] text-[#c2410c]">
                📄 {convo.source}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
