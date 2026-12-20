import type { Request, Response } from 'express'
import type {Pet} from '../data/pets'

type PetQueryParams = {
  species?: string
  adopted?: 'true' | 'false'
  minAge?: string,
  maxAge?: string
}

import { pets } from '../data/pets'

export const getPets = (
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
}

export const getPetsById = (req: Request<{id: string}>, res: Response<Pet | {message: string}>)=>{
  const pet = pets.find((p: Pet) => (p.id === Number(req.params.id)))
  if(pet) {
    res.json(pet)
  } else {
    res.status(404).json({message: `No pet with id ${req.params.id} found`})
  }
}