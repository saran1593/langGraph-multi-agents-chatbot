import { FinalView, InterruptView } from "./types";

const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type StartResult =
  | { status: "ok"; data: { kind: "need_approval"; interrupt: InterruptView } }
  | { status: "ok"; data: { kind: "final"; final: FinalView } }
  | { status: "error"; error?: string };

type ResumeResult =
  | { status: "ok"; data: { kind: "final"; final: FinalView } }
  | { status: "error"; error?: string };

export async function startAgentRun(input: string): Promise<StartResult> {
  const res = await fetch(`${BASE}/agent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input }),
  });
  return res.json();
}

export async function resumeAgentRun(
  threadId: string,
  approve: boolean
): Promise<ResumeResult> {
  const res = await fetch(`${BASE}/agent/approve`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ threadId, approve }),
  });
  return res.json();
}