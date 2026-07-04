import express from "express";
import cors from "cors";
import { graphRouter } from "./routes/graph";
import { env } from "node:process";


const app = express();
app.use(cors());
app.use(express.json());


app.use('/agent',graphRouter);

app.listen(env.PORT,()=>{
    console.log(`Server is running on port ${env.PORT}`);
})