"use client";

import { useId, useState, type ReactNode } from "react";

type ReadMoreProps = {
  /** Always visible. */
  children: ReactNode;
  /** Shown after the reader clicks "Read more". */
  more: ReactNode;
};

export default function ReadMore({ children, more }: ReadMoreProps) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="max-w-3xl space-y-5 text-lg">
      {children}

      {open && (
        <div id={id} className="space-y-5">
          {more}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        className="font-medium text-white underline underline-offset-4 hover:opacity-80"
      >
        {open ? "Show less" : "Read more"}
      </button>
    </div>
  );
}