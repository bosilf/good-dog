type Breed = {
  id: string,
  attributes: {
    name: string,
    description: string,
    life: {
      min: number,
      max: number
    }
  }
};

type BreedsResponse = {
  data: Breed[],
  links: {
    next?: string | null
  }
};

export async function getBreeds(): Promise<Breed[]> {
  const allBreeds: Breed[] = []
  let nextUrl: string | null =
    "https://dogapi.dog/api/v2/breeds";

    while (nextUrl) {
      const response = await fetch(nextUrl)
      
      if (!response.ok) {
        throw new Error("Could not fetch breeds")
      }
      
      const body: BreedsResponse = await response.json();

      allBreeds.push(...body.data)
      nextUrl = body.links.next ?? null
    }
  
  return allBreeds;
}