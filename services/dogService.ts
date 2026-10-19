type DogResponse = {
  message: string[];
  status: string;
};

export function getBreedUrl(imageUrl: string): string {
  const breed = new URL(imageUrl).pathname.split("/")[2];

  if (!breed) return "Unknown breed";
  return breed.split("-").reverse().join("-");
}

export function getBreedName(imageUrl: string): string {
  const breed = new URL(imageUrl).pathname.split("/")[2];

  if (!breed) return "Unknown breed";

  return breed.split("-").reverse().join(" ");
}

export async function getRandomDogs(): Promise<string[]> {
  const response = await fetch(
    "https://dog.ceo/api/breeds/image/random/3",
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Could not fetch dogs");
  }

  const data: DogResponse = await response.json();

  if (data.status !== "success") {
    throw new Error("The dog API returned an error");
  }

  return data.message;
}