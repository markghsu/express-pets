import express from 'express'
import type { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import { pets } from './data/pets'
import type { Pet } from './data/pets'

const PORT = 8000
const app:Express = express()

app.use(cors())

type PetQueryParams = {
  species?: string
  adopted?: 'true' | 'false'
  minAge?: string,
  maxAge?: string
}

app.get('/', (
  req: Request<{}, unknown, {}, PetQueryParams>,
  res: Response<Pet[]>
): void => {
  const { species, adopted, minAge, maxAge } = req.query
  let filteredPets: Pet[] = pets

  if(species) {
    filteredPets = filteredPets.filter((p: Pet) => p.species.toLowerCase() === species.toLowerCase())
  }

  if(adopted) {
    filteredPets = filteredPets.filter((p: Pet) => p.adopted === JSON.parse(adopted))
  }

  if (minAge) {
    filteredPets = filteredPets.filter((p:Pet):boolean=>
      p.age >= JSON.parse(minAge)
    )
  }

  if (maxAge) {
    filteredPets = filteredPets.filter((p:Pet):boolean=>
      p.age <= JSON.parse(maxAge)
    )
  }

  res.json(filteredPets)
})

/*
CHALLENGE: Complete the `/:id` route!
1. Type req, res, and callback's return value
2. Pull the `id` from the path params
3. Find the pet that matches said `id`
4. Send back said pet with `res.json()`
       
Don't worry about non-existent IDs or other TypeScript yet
*/

app.get('/:id', (req: Request<{id: string}>, res: Response<Pet | {message: string}>)=>{
  const pet = pets.find((p: Pet) => (p.id === Number(req.params.id)))
  if(pet) {
    res.json(pet)
  } else {
    res.status(404).json({message: `No pet with id ${req.params.id} found`})
  }
})

app.use((req: Request, res: Response<{message: string}>, next: NextFunction):void=> {
  res.status(404).json({message: "No route found"})
})

app.listen(PORT, (): void =>{
  console.log("Listening on port: ", PORT)
})