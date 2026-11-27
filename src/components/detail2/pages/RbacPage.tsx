"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { rbac } from "@/data/caseStudies";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Sect, Label, Chip, Bullets } from "../blocks";
import { cn } from "@/lib/cn";

const PERMISSIONS = ["Read", "Write", "Delete", "Manage"] as const;
const ROLES = ["Admin", "Operator", "Viewer"] as const;
const INITIAL: boolean[][] = [
  [true, true, true, true],
  [true, true, false, false],
  [true, false, false, false],
];

function AdminWindow() {
  const [grants, setGrants] = useState(INITIAL);
  const [resource, setResource] = useState(0);
  const [role, setRole] = useState(0);
  const [perm, setPerm] = useState(0);
  const allowed = grants[role][perm];
  const changed = grants.some((r, i) => r.some((g, j) => g !== INITIAL[i][j]));

  return (
    <div className="mock-window text-fg" data-theme="bone">
      <div className="flex items-center gap-2 border-b border-hair px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-ember" />
        <span className="h-2.5 w-2.5 rounded-full bg-sun" />
        <span className="h-2.5 w-2.5 rounded-full bg-moss" />
        <span className="mono ml-3 text-faint">admin · access-control</span>
        {changed && (
          <button type="button" onClick={() => setGrants(INITIAL)} className="mono ml-auto rounded-full px-3 py-1 text-accent ring-1 ring-[var(--accent)]">
            reset
          </button>
        )}
      </div>

      <div className="p-5 sm:p-7">
        <p className="eyebrow mb-4">Managing</p>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {rbac.purpose.map((p, i) => (
            <button
              key={p}
              type="button"
              onClick={() => setResource(i)}
              aria-pressed={resource === i}
              className={cn("rounded-xl px-2 py-4 text-center text-[0.8rem] font-semibold transition-colors", resource === i ? "bg-[var(--color-ink)] text-paper" : "bg-soft hover:bg-[var(--hair)]")}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-xl ring-1 ring-[var(--hair)]">
          <div className="grid grid-cols-[1.1fr_repeat(4,1fr)] items-center bg-soft px-3 py-2.5">
            <span className="mono text-faint !text-[0.6rem]">role</span>
            {PERMISSIONS.map((p, j) => (
              <span key={p} className={cn("mono text-center !text-[0.58rem] transition-colors", perm === j ? "text-accent" : "text-faint")}>{p}</span>
            ))}
          </div>
          {ROLES.map((r, i) => (
            <div key={r} className={cn("grid grid-cols-[1.1fr_repeat(4,1fr)] items-center border-t border-hair px-3 py-3 transition-colors", role === i && "bg-[color-mix(in_oklab,var(--accent)_8%,transparent)]")}>
              <button type="button" onClick={() => setRole(i)} className="mono text-left text-fg">{r}</button>
              {grants[i].map((g, j) => (
                <button
                  key={j}
                  type="button"
                  aria-label={`${r} ${PERMISSIONS[j]}: ${g ? "granted" : "denied"}. Click to toggle`}
                  onClick={() => {
                    setRole(i);
                    setPerm(j);
                    setGrants((prev) => prev.map((row, ri) => (ri === i ? row.map((v, ci) => (ci === j ? !v : v)) : row)));
                  }}
                  className="mx-auto"
                >
                  <motion.span
                    animate={{ scale: role === i && perm === j ? 1.15 : 1 }}
                    className={cn("grid h-7 w-10 place-items-center rounded-full text-xs font-bold transition-colors", g ? "bg-[var(--color-moss)] text-[var(--color-ink)]" : "bg-[var(--hair)] text-faint")}
                  >
                    {g ? "✓" : "–"}
                  </motion.span>
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* access check */}
        <div className="mt-5 flex items-center justify-between gap-4 rounded-xl bg-[var(--color-ink)] p-4 text-paper">
          <p className="mono !normal-case !tracking-normal text-[#f4eedf]/70">
            can <b className="text-paper">{ROLES[role]}</b> {PERMISSIONS[perm].toLowerCase()} <b className="text-paper">{rbac.purpose[resource]}</b>?
          </p>
          <AnimatePresence mode="wait">
            <motion.span
              key={`${role}${perm}${allowed}`}
              initial={{ scale: 1.8, rotate: -14, opacity: 0 }}
              animate={{ scale: 1, rotate: -4, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
              className={cn("rounded-md border-2 px-3 py-1 font-mono text-xs font-bold tracking-widest", allowed ? "border-[var(--color-moss)] text-[var(--color-moss)]" : "border-ember text-ember")}
            >
              {allowed ? "ALLOWED" : "DENIED"}
            </motion.span>
          </AnimatePresence>
        </div>
        <p className="mono mt-3 text-faint !normal-case !tracking-normal">Click any cell to toggle a grant.</p>
      </div>
    </div>
  );
}

export function RbacPage() {
  return (
    <>
      <Sect theme="ink">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <Label n="01">Highlights</Label>
            <Fade className="mt-5 flex flex-wrap gap-2">
              <Chip>{rbac.tech}</Chip>
              {rbac.purpose.map((p) => (
                <Chip key={p}>{p}</Chip>
              ))}
            </Fade>
            <h2 className="display mt-10 text-[clamp(2.2rem,4.6vw,4.2rem)]">
              <Split text={"Permissions you can *see.*\nAccess you can *prove.*"} />
            </h2>
            <Bullets items={rbac.highlights} className="mt-10" />
          </div>
          <Fade delay={0.1}>
            <AdminWindow />
          </Fade>
        </div>
      </Sect>
    </>
  );
}
