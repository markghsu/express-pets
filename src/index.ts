import express from 'express'
import type { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import { pets } from './data/pets'
import type { Pet } from './data/pets'

const PORT = 8000
const app:Express = express()

app.get('/', (req: Request, res: Response<Pet[]>): void => {
  res.json(pets)
})

app.use((req:Request, res:Response<{message: string}>, next: NextFunction):void=> {
  res.status(404).json({message: "No route found"})
})

app.use(cors())

app.listen(PORT, (): void =>{
  console.log("Listening on port: ", PORT)
})