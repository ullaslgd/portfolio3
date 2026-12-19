"use client";

import { useId, useRef, type ReactNode } from "react";

type CardProps = {
  title: string;
  artwork: ReactNode;
  children: ReactNode;
  compact?: boolean;
};

export default function Category({ title, artwork, children, compact }: CardProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className={`group flex w-full items-center rounded-2xl border border-zinc-200 bg-[#fffefd] text-left transition hover:border-violet-300 hover:shadow-md focus-visible:outline-violet-600 ${
          compact ? "gap-3 px-3 py-2 lg:gap-5 lg:px-5" : "gap-2 px-2 py-1 lg:gap-3 lg:px-3"
        }`}
      >
        <span className={compact ? "w-14 shrink-0 lg:w-[72px]" : "w-16 shrink-0 lg:w-20"}>
          {artwork}
        </span>
        <span className="text-lg font-extrabold italic leading-tight tracking-[-0.035em] text-black sm:text-xl lg:text-2xl">
          {title}
        </span>
        <svg aria-hidden="true" className="ml-auto size-5 shrink-0 text-violet-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 19 19 5M6 5h13v13" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="m-auto max-h-[85dvh] w-[90%] max-w-xl rounded-2xl bg-white shadow-xl backdrop:bg-slate-950/40"
      >
        <div className="p-5 sm:p-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 id={titleId} className="section-title">{title}</h2>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
              className="size-10 shrink-0 rounded-full bg-violet-50 text-2xl text-violet-700 hover:bg-violet-100"
            >
              ×
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
