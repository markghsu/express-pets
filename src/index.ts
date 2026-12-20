import express from 'express'
import type { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import { petRouter } from './routes/pets.routes'

const PORT = 8000
const app:Express = express()

app.use(cors())

app.use('/pets', petRouter)

app.use((req: Request, res: Response<{message: string}>, next: NextFunction):void=> {
  res.status(404).json({message: "No route found"})
})

app.listen(PORT, (): void =>{
  console.log("Listening on port: ", PORT)
})