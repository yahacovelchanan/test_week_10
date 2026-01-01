import express from 'express'
import { config } from 'dotenv'
import usersRouter from './routes/usersR.js'
import messagesRouter from './routes/messagesR.js'
config()
const app = express();
const port =process.env.PORT;

app.use(express.json());


app.use("/api",usersRouter)
app.use("/api",messagesRouter)




app.listen(port, () => {
    console.log(`server runing on http://localhost:${port}`);
})