"use client";

import { ThumbsUp, ThumbsDown, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { FinalView, InterruptView } from "@/lib/types";

/* ─────────────── Approval Panel ─────────────── */
interface ApprovalPanelProps {
  interrupt: InterruptView;
  onApprove: () => void;
  onReject: () => void;
  isLoading: boolean;
}

function ApprovalPanel({ interrupt, onApprove, onReject, isLoading }: ApprovalPanelProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-1">
        <AlertCircle className="w-5 h-5 text-amber-500" />
        <h3 className="text-lg font-semibold text-gray-900">Approval Required</h3>
      </div>
      <p className="text-sm text-gray-500 mb-5">{interrupt.prompt}</p>

      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
        Planned Steps
      </p>
      <ol className="space-y-2 mb-6 list-decimal list-inside">
        {interrupt.steps.map((step, i) => (
          <li key={i} className="text-sm text-gray-700 leading-relaxed">
            {step}
          </li>
        ))}
      </ol>

      <div className="flex gap-3">
        <button
          id="approve-btn"
          onClick={onApprove}
          disabled={isLoading}
          className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-gray-900 hover:bg-gray-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all py-3 text-sm font-semibold text-white"
        >
          <ThumbsUp className="w-4 h-4" />
          Approve &amp; Continue
        </button>
        <button
          id="reject-btn"
          onClick={onReject}
          disabled={isLoading}
          className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-gray-300 hover:bg-gray-50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all py-3 text-sm font-semibold text-gray-800"
        >
          <ThumbsDown className="w-4 h-4" />
          Reject Plan
        </button>
      </div>
    </div>
  );
}

/* ─────────────── Final Result Panel ─────────────── */
interface FinalPanelProps {
  final: FinalView;
}

const statusColor: Record<FinalView["status"], string> = {
  done: "text-emerald-600",
  cancelled: "text-gray-500",
  planned: "text-blue-500",
};

function FinalPanel({ final }: FinalPanelProps) {
  const color = statusColor[final.status] ?? "text-gray-700";

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-6">
      {/* Status message */}
      {final.message && (
        <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
            Status Message
          </p>
          <p className="text-sm text-gray-600">{final.message}</p>
        </div>
      )}

      {/* Execution steps */}
      {final.steps && final.steps.length > 0 && (
        <div>
          <h4 className="text-base font-semibold text-gray-900 mb-3">Execution Steps</h4>
          <div className="flex gap-4">
            <div className={`flex items-center gap-1.5 text-sm font-semibold ${color} shrink-0`}>
              <CheckCircle2 className="w-4 h-4" />
              Execution Result
            </div>
            <ol className="space-y-1.5 list-decimal list-inside flex-1">
              {final.steps.map((step, i) => (
                <li key={i} className="text-sm text-gray-700 leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* Results cards */}
      {final.results && final.results.length > 0 && (
        <div>
          <h4 className="text-base font-semibold text-gray-900 mb-3">Results</h4>
          <div className="flex gap-4">
            <div className={`flex items-center gap-1.5 text-sm font-semibold ${color} shrink-0`}>
              <CheckCircle2 className="w-4 h-4" />
              Execution Result
            </div>
            <div className="flex-1 space-y-3">
              {final.results.map((r, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-gray-100 bg-gray-50/60 px-4 py-3"
                >
                  <p className="text-sm font-medium text-gray-800 leading-snug">{r.step}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-snug">{r.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────── Public export ─────────────── */
export { ApprovalPanel, FinalPanel };
