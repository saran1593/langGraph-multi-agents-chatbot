

export type InterruptView = {
    threadId: string;
    steps: string[];
    prompt: string;
}

export type FinalView = {
    status: "planned" | "done" | "cancelled";
    message?: string;
    steps?: string[];
    results?: { step: string, note: string }[];

}

export type AgentResponse = {
    status: 'ok' | 'error';
    data?: InterruptView | FinalView;
    error?: string;
}