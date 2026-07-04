import { z } from "zod";
import { env } from "../../utils/env";
import { ChatOpenAI } from "@langchain/openai";
import { State } from "../types";

const PlanSchema = z.object({
    steps: z.array(z.string().min(3)).min(1).max(10)
});

type plan = z.infer<typeof PlanSchema>

function makeModel() {
    return new ChatOpenAI({
        apiKey: env.OPENAI_API_KEY,
        model: env.OPENAI_MODEL,
        temperature: 0.2
    })
}

const system = [
    "You are a helpful planner",
    "Return only JSON that matches the schema",
    "keep steps conrete and actionable and beginner friendly",
].join("\n");

function userPrompt(input: string) {
    return [
        `User goal: ${input}`,
        `Draft a plan with 3-5 steps, each steps is a short sentence`
    ].join("\n");
}

function takeFirstN(arr:any[],n=5): string[]{
    return Array.isArray(arr)?arr.slice(0,Math.max(0,n)):[];
}

export async function planMode(state: State): Promise<Partial<State>> {
    if (state.status === "cancelled") {
        return {}
    }
    const model = makeModel();
    const structured = model.withStructuredOutput(PlanSchema)

    const plan = await structured.invoke([
        {
            role: 'system', content: system
        },
        {
            role: "user", content: userPrompt(state.input)
        }
    ]);

    const steps = takeFirstN(plan.steps,5);

    return {
        steps,
        status: "planned"
    }
}