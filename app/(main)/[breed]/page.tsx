import BreedGallery from "@/components/BreedGallery";
import BreedInfo from "@/components/BreedInfo";
import BackButton from "@/components/buttons/BackButton";
import names from "@/data/names.json";

type DogResponse = {
  message: string[];
  status: string;
};

export default async function BreedListPage({
  params,
}: {
  params: { breed: string };
}) {
  const { breed } = await params;
  const breedName = breed.split("-").join(" ");
  const breedPath = breed.split("-").reverse().join("/");

  const response = await fetch(
    `https://dog.ceo/api/breed/${breedPath}/images`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error("Could not fetch dog images");
  }

  const data: DogResponse = await response.json();

  if (data.status !== "success") {
    throw new Error("The dog API returned an error");
  }

  function getNameForImage(imageUrl: string): string {
    let hash = 0;
    for (const character of imageUrl) {
      hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
    }

    return names[hash % names.length];
  }

  const dogs = data.message.map((image) => ({
    image,
    name: getNameForImage(image),
  }));
  const totalImages = data.message.length;

  return (
    <main className="flex-1">
      <section className="section">
        <BackButton />
        <BreedInfo breedName={breedName} />
        <div className="tag">
          <p>
            They consist of{" "}
            <span className="font-extrabold">{totalImages}</span> of our union
            members
          </p>
        </div>
      </section>
      <BreedGallery key={breed} dogs={dogs} />
    </main>
  );
}
