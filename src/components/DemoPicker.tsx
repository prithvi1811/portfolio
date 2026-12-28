"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface Demo {
  name: string;
  description: string;
  href: string;
}

const demos: Demo[] = [
  {
    name: "RAG Chatbot",
    description:
      "Answers questions from GitHub repositories, built from scratch with Llama3, LangChain, and vector embeddings.",
    href: "https://app-repo-ai-chatbot-6eqxjdot9kmeyukobcteth.streamlit.app/",
  },
  {
    name: "Explanation of Benefits Explainer",
    description:
      "Reads a medical bill (text, photo, or PDF) with Claude, flags billing errors, and explains what you owe in plain English.",
    href: "https://eob-explainer.vercel.app",
  },
  {
    name: "AI PM Prompt Library",
    description:
      "Prompt-engineering case study and n8n workflows that automate repetitive PM tasks — user story generation and meeting recaps.",
    href: "https://github.com/prithvi1811/ai-pm-prompt-library",
  },
  {
    name: "Subscription Tracker",
    description:
      "Signs in with Google, scans Gmail for subscription receipts with Claude, and emails a digest before renewals hit your card.",
    href: "https://subscription-tracker-web-phi.vercel.app",
  },
];

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
      <path
        d="M4 5.5h16v10H9l-4 4v-4H4v-10Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReceiptIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
      <path d="M7 3.5h6.5L18 8v11.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 3.5V8h5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 12h6M9 15h6" strokeLinecap="round" />
    </svg>
  );
}

function WorkflowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
      <rect x="3.5" y="4" width="6" height="5" rx="1" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="14.5" y="15" width="6" height="5" rx="1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 6.5h4a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2h.5M6.5 9v6a2 2 0 0 0 2 2h.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
      <path d="M6 10a6 6 0 1 1 12 0c0 3.2 1 5 1.8 6H4.2C5 15 6 13.2 6 10Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 19a2 2 0 0 0 4 0" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const icons = [ChatIcon, ReceiptIcon, WorkflowIcon, BellIcon];

export default function DemoPicker() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100"
      >
        See all my AI demos
      </button>

      {open && mounted && createPortal(
        <div
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white/95 p-6 text-left shadow-2xl shadow-black/40 backdrop-blur-md sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.06]"
              style={{ backgroundImage: "url(/bg/ai1.jpg)" }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-white/95 to-white" />

            <div className="relative mb-6 flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-zinc-900">Pick a demo</h3>
                <p className="mt-1 text-sm text-zinc-500">
                  AI products and workflows, built end to end.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="rounded-full p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
                  <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="relative space-y-3">
              {demos.map((demo, i) => {
                const Icon = icons[i];
                return (
                  <a
                    key={demo.name}
                    href={demo.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                    className="group flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition hover:border-zinc-300 hover:bg-zinc-100"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-200/70 text-zinc-600 group-hover:text-zinc-900">
                      <Icon />
                    </span>
                    <span className="text-left">
                      <span className="flex items-center gap-1.5 text-sm font-medium text-zinc-900">
                        {demo.name}
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.5}
                          className="h-3.5 w-3.5 text-zinc-400 transition group-hover:text-zinc-600"
                        >
                          <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="mt-1 block text-left text-xs leading-5 text-zinc-500">
                        {demo.description}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
