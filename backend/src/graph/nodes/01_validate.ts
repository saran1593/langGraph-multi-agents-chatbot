import { State } from "../types";


export async function validateNode(state: State): Promise<Partial<State>> {
    const raw = state.input ?? "";
    const trimmedRaw = raw.trim();

    if (trimmedRaw.length < 5) {
        return { status: 'cancelled', message: "Please provide proper Input" };
    }
    const MAX = 300;
    const safeInput = trimmedRaw.length > MAX ? trimmedRaw.slice(0, MAX) + "..." : trimmedRaw;


    return {
        input: safeInput
    }
}