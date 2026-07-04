"use client";

import { Sparkles, Loader2 } from "lucide-react";

interface AgentFormProps {
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export default function AgentForm({
  input,
  onInputChange,
  onSubmit,
  isLoading,
}: AgentFormProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
      <h2 className="flex items-center gap-2 text-xl font-semibold text-[#1a9bb5] mb-5">
        <Sparkles className="w-5 h-5" />
        Task Agent
      </h2>

      <textarea
        id="agent-input"
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !isLoading) {
            e.preventDefault();
            onSubmit();
          }
        }}
        placeholder="Describe your task…"
        rows={2}
        disabled={isLoading}
        className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a9bb5]/40 transition-all disabled:opacity-60"
      />

      <button
        id="run-agent-btn"
        onClick={onSubmit}
        disabled={isLoading || input.trim().length < 5}
        className="mt-4 w-full flex items-center justify-center gap-2 rounded-lg bg-gray-900 hover:bg-gray-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all py-3 text-sm font-semibold text-white"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Running…
          </>
        ) : (
          "Run Agent"
        )}
      </button>
    </div>
  );
}
