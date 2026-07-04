"use client";

import { useState } from "react";
import AgentForm from "@/components/task-agent/AgentForm";
import { ApprovalPanel, FinalPanel } from "@/components/task-agent/RunLogs";
import { startAgentRun, resumeAgentRun } from "@/lib/api";
import { FinalView, InterruptView } from "@/lib/types";

type Phase =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "need_approval"; interrupt: InterruptView }
  | { kind: "final"; final: FinalView }
  | { kind: "error"; message: string };

export default function AgentPage() {
  const [input, setInput] = useState("");
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });

  const isLoading = phase.kind === "loading";

  async function handleRun() {
    if (input.trim().length < 5) return;
    setPhase({ kind: "loading" });
    try {
      const res = await startAgentRun(input.trim());
      if (res.status === "error") {
        setPhase({ kind: "error", message: res.error ?? "Unknown error" });
        return;
      }
      if (res.data.kind === "need_approval") {
        setPhase({ kind: "need_approval", interrupt: res.data.interrupt });
      } else {
        setPhase({ kind: "final", final: res.data.final });
      }
    } catch (e: any) {
      setPhase({ kind: "error", message: e?.message ?? "Network error" });
    }
  }

  async function handleDecision(approve: boolean) {
    if (phase.kind !== "need_approval") return;
    const { threadId } = phase.interrupt;
    setPhase({ kind: "loading" });
    try {
      const res = await resumeAgentRun(threadId, approve);
      if (res.status === "error") {
        setPhase({ kind: "error", message: res.error ?? "Unknown error" });
        return;
      }
      setPhase({ kind: "final", final: res.data.final });
    } catch (e: any) {
      setPhase({ kind: "error", message: e?.message ?? "Network error" });
    }
  }

  function handleNewRun() {
    setPhase({ kind: "idle" });
    setInput("");
  }

  return (
    <main className="min-h-screen bg-zinc-50 flex flex-col items-center py-12 px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">LangGraph Task Agent</h1>
        <p className="text-sm text-gray-500 mt-1">
          AI-Powered task planning and execution with human-in-the-loop
        </p>
      </div>

      <div className="w-full max-w-2xl space-y-4">
        {/* Agent form — always visible */}
        <AgentForm
          input={input}
          onInputChange={setInput}
          onSubmit={handleRun}
          isLoading={isLoading}
        />

        {/* Approval panel */}
        {phase.kind === "need_approval" && (
          <ApprovalPanel
            interrupt={phase.interrupt}
            onApprove={() => handleDecision(true)}
            onReject={() => handleDecision(false)}
            isLoading={isLoading}
          />
        )}

        {/* Final result */}
        {phase.kind === "final" && (
          <>
            <FinalPanel final={phase.final} />
            <button
              id="new-run-btn"
              onClick={handleNewRun}
              className="w-full rounded-lg border border-gray-200 bg-white hover:bg-gray-50 py-2.5 text-sm font-medium text-gray-600 transition-all"
            >
              ↩ Start new task
            </button>
          </>
        )}

        {/* Error */}
        {phase.kind === "error" && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4">
            <p className="text-sm font-medium text-red-700">{phase.message}</p>
            <button
              id="retry-btn"
              onClick={handleNewRun}
              className="mt-2 text-xs text-red-500 underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {phase.kind === "loading" && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-3 animate-pulse">
            <div className="h-4 w-1/3 rounded bg-gray-100" />
            <div className="h-3 w-full rounded bg-gray-100" />
            <div className="h-3 w-5/6 rounded bg-gray-100" />
            <div className="h-3 w-4/6 rounded bg-gray-100" />
          </div>
        )}
      </div>
    </main>
  );
}