import { Router } from 'express';
import { z } from 'zod';
import { startAgentRun, resumeAgentRun } from '../graph/graph';

const router = Router();

const startShema = z.object({
    input: z.string().min(1, "Input is required"),
});

const ApproveSchema = z.object({
    threadId: z.string().min(1, "ThreadId is required"),
    approve: z.boolean()
})

router.post('/', async (req, res) => {
    const validation = startShema.safeParse(req.body);
    if (!validation.success) {
        return res.status(400).json(validation.error.issues.map(e => ({
            code: e.code,
            message: e.message,
            path: e.path
        })))
    }
    const input = validation.data.input
    try {
        const result = await startAgentRun(input);
        if ('final' in result) {
            return res.json({
                status: 'ok',
                data: {
                    kind: 'final',
                    final: result.final
                }
            })
        }
        if ('interrupt' in result) {
            return res.json({
                status: 'ok',
                data: {
                    kind: 'need_approval',
                    interrupt: {
                        threadId: result.interrupt.threadId,
                        steps: result.interrupt.steps,
                        prompt: "Approve the generated plan to execute or reject the plan to cancel"
                    }
                }
            })
        }
        return res.status(500).json({ status: "error", message: "Unexpected result from graph" })
    } catch (error) {
        console.error(error);
        return res.status(500).json({ status: "error", message: "Internal Server Error" })
    }
})

router.post('/approve', async (req,res) => {
    const validation = ApproveSchema.safeParse(req.body);
    if(!validation.success){
        return res.status(400).json(validation.error.issues.map(e=>({
            code:e.code,
            message:e.message,
            path:e.path
        })))
    }
    const {threadId,approve} = validation.data;
    try {
        const finalState = await resumeAgentRun({threadId,approve});
        return res.json({
            status:'ok',
            data:{
                kind:'final',
                final:finalState
            }
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({ status: "error", message: "Internal Server Error" })
    }
})

export {router as graphRouter}