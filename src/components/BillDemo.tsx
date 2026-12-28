"use client";

import { useRef, useState } from "react";
import DemoPicker from "./DemoPicker";

type Row = [service: string, allowed: number, planPaid: number, youOwe: number];
type Guess = number | "fine" | null;

interface Bill {
  name: string;
  provider: string;
  date: string;
  owed: number;
  rows: Row[];
  problemRows: number[];
  title: string;
  explanation: string;
  question?: string;
}

// Bills are the synthetic samples from the eob-explainer repo. Each title, explanation,
// and question is quoted word for word from a saved run of that app (Dec 2026).
const bills: Bill[] = [
  {
    name: "Lab tests",
    provider: "Metro Diagnostics Lab",
    date: "January 22, 2026",
    owed: 30.4,
    rows: [
      ["Metabolic panel (80053)", 62, 49.6, 12.4],
      ["Metabolic panel (80053)", 62, 49.6, 12.4],
      ["Complete blood count (85025)", 28, 22.4, 5.6],
    ],
    problemRows: [0, 1],
    title: "Possible duplicate charge",
    explanation:
      "CPT 80053 (Comprehensive metabolic panel) appears twice on the same service date (01/22/2026) with the exact same billed amount of $145.00, allowed amount of $62.00, and patient responsibility of $12.40. The same lab panel is usually only run and billed once per day, so this duplicate is worth confirming before you pay.",
  },
  {
    name: "Knee surgery",
    provider: "Sunrise Surgical Associates",
    date: "April 9, 2026",
    owed: 1050,
    rows: [["Knee arthroscopy (29881)", 2100, 1680, 1050]],
    problemRows: [0],
    title: "Numbers don't add up for this claim",
    explanation:
      "The allowed amount is $2,100. The plan paid $1,680 and you were assigned $1,050 in patient responsibility. Those two add up to $2,730 — which is $630 more than the allowed amount. In a typical EOB, the plan-paid plus your share should equal the allowed amount, so this overcharge of about $630 is worth questioning.",
    question:
      "How was my $1,050 patient responsibility calculated — is it a deductible, coinsurance, or both?",
  },
  {
    name: "Physical therapy",
    provider: "Riverside Physical Therapy",
    date: "February 3, 2026",
    owed: 91.6,
    rows: [
      ["Therapeutic exercise (97110)", 58, 46.4, 11.6],
      ["Manual therapy (97140), denied", 0, 0, 80],
    ],
    problemRows: [1],
    title: "Denial with no reason given",
    explanation:
      "The manual therapy service (CPT 97140) was denied, but the EOB does not list a reason code or explanation. You were assigned the full $80.00 billed amount as your responsibility. Denials without a stated reason are worth questioning, since they can sometimes be reversed if the service was medically necessary or if a coding/authorization issue can be corrected.",
    question:
      "Why was CPT 97140 (manual therapy) denied, and what is the specific denial reason code?",
  },
  {
    name: "Annual physical",
    provider: "Lakeside Family Medicine",
    date: "March 12, 2026",
    owed: 0,
    rows: [["Preventive visit (99395)", 180, 180, 0]],
    problemRows: [],
    title: "No problems flagged",
    explanation:
      "Because preventive care is covered at 100% under your plan, your share is $0. Everything on this statement adds up correctly and nothing looks out of place.",
  },
];

const columns = ["Allowed", "Plan paid", "You owe"];
const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const actionClass =
  "min-h-[44px] rounded-full border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100";

export default function BillDemo() {
  const [billIndex, setBillIndex] = useState(0);
  const [guess, setGuess] = useState<Guess>(null);
  const [revealed, setRevealed] = useState(false);
  const answerRef = useRef<HTMLDivElement>(null);

  const bill = bills[billIndex];
  const correct =
    guess === "fine"
      ? bill.problemRows.length === 0
      : guess !== null && bill.problemRows.includes(guess);

  function pickBill(index: number) {
    setBillIndex(index);
    setGuess(null);
    setRevealed(false);
  }

  function reveal(next: Guess) {
    setGuess(next);
    setRevealed(true);
    // Below lg the answer sits under the bill, so bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() =>
        answerRef.current?.scrollIntoView({ block: "center" })
      );
    }
  }

  function rowColor(index: number) {
    if (!revealed) return "border-zinc-200 bg-white hover:border-zinc-400";
    if (bill.problemRows.includes(index)) return "border-amber-500 bg-amber-50";
    if (bill.problemRows.length === 0) return "border-emerald-400 bg-emerald-50";
    return "border-zinc-200 bg-white";
  }

  return (
    // z-30 keeps this clickable above the faded-out hero overlay (fixed, z-20).
    <div id="try" className="relative z-30 scroll-mt-16">
      <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Try it</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
        Can you spot the billing problem?
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-500">
        I built an AI tool that reads medical bills and flags charges worth a phone
        call. Pick a sample bill, choose the line that looks wrong, and compare your
        answer with what the tool found.
      </p>

      <div role="group" aria-label="Sample bills" className="mt-7 flex flex-wrap gap-2">
        {bills.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={i === billIndex}
            onClick={() => pickBill(i)}
            className={`min-h-[44px] rounded-full border px-4 text-sm transition ${
              i === billIndex
                ? "border-zinc-900 bg-zinc-900 text-white"
                : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6">
          <div className="mb-6 flex justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-zinc-900">{bill.provider}</h3>
              <p className="mt-1 text-sm text-zinc-500">{bill.date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-zinc-500">You owe</p>
              <p className="text-3xl font-semibold tabular-nums text-zinc-900">
                {money(bill.owed)}
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden grid-cols-[minmax(0,1fr)_repeat(3,88px)] gap-2.5 px-4 pb-2 text-xs text-zinc-500 sm:grid"
          >
            <span>Service</span>
            {columns.map((column) => (
              <span key={column} className="text-right">
                {column}
              </span>
            ))}
          </div>

          <div className="space-y-2">
            {bill.rows.map(([service, ...amounts], i) => (
              <button
                key={`${bill.name}-${i}`}
                type="button"
                aria-pressed={guess === i}
                onClick={() => reveal(i)}
                className={`grid w-full grid-cols-3 items-center gap-2.5 rounded-lg border p-4 text-left text-sm tabular-nums text-zinc-900 transition sm:grid-cols-[minmax(0,1fr)_repeat(3,88px)] ${rowColor(i)} ${
                  guess === i ? "ring-2 ring-zinc-900" : ""
                }`}
              >
                <span className="col-span-3 font-medium sm:col-span-1 sm:font-normal">
                  {service}
                </span>
                {amounts.map((amount, j) => (
                  <span key={columns[j]} className="sm:text-right">
                    <span className="block text-xs text-zinc-500 sm:sr-only">
                      {columns[j]}{" "}
                    </span>
                    {money(amount)}
                  </span>
                ))}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button type="button" onClick={() => reveal("fine")} className={actionClass}>
              Looks fine to me
            </button>
            <button type="button" onClick={() => reveal(null)} className={actionClass}>
              Show me the answer
            </button>
          </div>
        </div>

        <div
          ref={answerRef}
          className="flex flex-col rounded-xl border border-zinc-200 bg-white p-5 sm:p-6"
        >
          <div aria-live="polite" aria-atomic="true">
            {revealed ? (
              <>
                {guess !== null ? (
                  <p
                    className={`mb-1.5 text-sm font-semibold ${
                      correct ? "text-emerald-700" : "text-red-700"
                    }`}
                  >
                    {correct ? "You got it" : "Not quite"}
                  </p>
                ) : null}
                <h3 className="text-xl font-semibold text-zinc-900">{bill.title}</h3>
                <p className="mt-2.5 text-sm leading-7 text-zinc-600">
                  {bill.explanation}
                </p>
                {bill.question ? (
                  <div className="mt-5 border-t border-zinc-200 pt-4 text-sm leading-7 text-zinc-600">
                    <p className="font-medium text-zinc-500">What to ask</p>
                    <p>{bill.question}</p>
                  </div>
                ) : null}
              </>
            ) : (
              <>
                <h3 className="text-xl font-semibold text-zinc-900">Your turn</h3>
                <p className="mt-2.5 text-sm leading-7 text-zinc-600">
                  Choose the line you think is wrong. If nothing stands out, choose
                  &ldquo;Looks fine to me&rdquo;.
                </p>
              </>
            )}
          </div>
          <a
            href="https://eob-explainer.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="mt-auto pt-5 text-sm font-medium text-zinc-900 underline underline-offset-4"
          >
            Try the full app
          </a>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-zinc-500">
        Bills are made up. Findings are quoted from a saved run of the app, showing the
        main one for each bill. Not medical, legal, or insurance advice.
      </p>

      <div className="mt-6">
        <DemoPicker />
      </div>
    </div>
  );
}
