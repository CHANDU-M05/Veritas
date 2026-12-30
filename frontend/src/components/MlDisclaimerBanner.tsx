import { useState } from "react";
import Icon from "./Icon";

const ML_MODULE_DISCLOSURES = [
  {
    code: "M3",
    name: "Fundamental Health",
    model: "Peer Cohort Isolation Forest",
    scope: "Scores peer financial-ratio rarity via Isolation Forest alongside deterministic weighted health scores. External bankruptcy ML remains blocked for live equities.",
  },
  {
    code: "M4",
    name: "Technical Scenario",
    model: "Ridge ML (Experimental Scenario)",
    scope: "Experimental 4-feature causal Ridge ML scenario cone anchored at current holding price (16-equity future volatility ROC-AUC: 66.68%, not an accepted predictive model). Visualization only.",
  },
  {
    code: "M5",
    name: "News & Sentiment",
    model: "Multinomial Naive Bayes + Lexicon",
    scope: "Advisory headline polarity scoring separate from deterministic event extraction. Does not infer unconfirmed corporate actions.",
  },
  {
    code: "M6",
    name: "Risk & Anomaly",
    model: "20D Window Isolation Forest",
    scope: "Scores 20-day return, volatility, and drawdown windows alongside 95% historical daily tail loss. Does not replace deterministic risk rules or contradiction checks.",
  },
  {
    code: "M7",
    name: "Supervisor Orchestration",
    model: "LangGraph + Advisory NB Telemetry",
    scope: "Deterministic LangGraph routing, retries and verification remain authoritative. Experimental claim-to-agent attribution research is not evidence of independent supervisor routing accuracy.",
  },
];

export default function MlDisclaimerBanner({ compact = false }: { compact?: boolean }) {
  const [expanded, setExpanded] = useState(false);

  if (compact) {
    return (
      <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-[11px] leading-relaxed text-zinc-400">
        <div className="font-semibold text-amber-300 mb-1">
          Advisory ML &amp; AI Methodology Disclosure (M3–M7)
        </div>
        <p>
          Machine learning outputs across Fundamental Peer Isolation Forest (M3), Technical Ridge ML
          experimental scenario cone (M4, not an accepted predictive model), News Multinomial NB Sentiment (M5),
          Risk 20D Window Isolation Forest (M6), and Supervisor Orchestration telemetry (M7, where deterministic
          LangGraph routing, retries, and verification remain authoritative) are strictly advisory and
          informational. Deterministic sourced data (<code className="text-zinc-300">FACT</code>) and
          reproducible calculations (<code className="text-zinc-300">CALC</code>) remain authoritative. Nothing
          on this platform constitutes investment, financial, legal, or tax advice.
        </p>
      </div>
    );
  }

  return (
    <footer
      aria-label="Machine Learning & AI Methodology Disclosure"
      className="rounded-xl border border-[#282D36] bg-[#111318] px-4 py-3 text-xs shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-amber-500/10 text-amber-400">
            <Icon name="shield" size={13} />
          </span>
          <p className="text-[11px] sm:text-xs text-zinc-400 leading-snug">
            <strong className="font-semibold text-zinc-200">ML &amp; AI Disclosure (M3–M7):</strong>{" "}
            Advisory statistical models only · Deterministic <code className="text-zinc-300">FACT</code> /{" "}
            <code className="text-zinc-300">CALC</code> verification remains authoritative · Informational only, not investment advice.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="shrink-0 rounded-lg border border-[#282D36] bg-[#171A20] px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:text-white transition"
        >
          {expanded ? "Hide Details ▴" : "Methodology ▾"}
        </button>
      </div>

      {expanded && (
        <div className="mt-3 border-t border-[#282D36] pt-3 space-y-2.5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {ML_MODULE_DISCLOSURES.map((m) => (
              <div
                key={m.code}
                className="rounded-lg border border-[#282D36] bg-[#171A20] p-2.5 space-y-1"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-bold text-emerald-400">{m.code}</span>
                  <span className="text-[10px] font-mono text-zinc-400 truncate">{m.model}</span>
                </div>
                <div className="text-[11px] font-semibold text-zinc-200">{m.name}</div>
                <p className="text-[11px] leading-relaxed text-zinc-400">{m.scope}</p>
              </div>
            ))}
          </div>
          <p className="text-[11px] leading-relaxed text-zinc-400">
            Historical backtests, benchmark scores, and volatility scenarios do not guarantee future market
            performance. Machine learning signals are never used to fabricate missing data or override conflicting
            agent findings.
          </p>
        </div>
      )}
    </footer>
  );
}
