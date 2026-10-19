import { getBreeds } from "@/services/breedService";

const breedAliases: Record<string, string> = {
  "shepherd german": "german shepherd dog",
  lhasa: "lhasa apso",
  "miniature poodle": "poodle (miniature)",
  "toy poodle": "poodle (toy)",
  "standard poodle": "poodle (standard)",
  schnauzer: "standard schnauzer",
  "german pointer": "german shorthaired pointer",
  clumber: "clumber spaniel",
  entlebucher: "entlebucher mountain dog",
  "dandie terrier": "dandie dinmont terrier",
  "bernese mountain": "bernese mountain dog",
  husky: "siberian husky",
  "bull mastiff": "bullmastiff",
  "welsh spaniel": "welsh springer spaniel",
  coonhound: "black and tan coonhound",
  "walker hound": "treeing walker coonhound",
  "chesapeake retriever": "chesapeake bay retriever",
  pembroke: "pembroke welsh corgi",
  "english sheepdog": "old english sheepdog",
  appenzeller: "appenzeller sennenhund",
  labrador: "labrador retriever",
  shihtzu: "shih tzu",
  "english hound": "english foxhound",
  "toy terrier": "toy fox terrier",
  "fox terrier": "wire fox terrier",
  "english springer": "english springer spaniel",
  "curly retriever": "curly coated retriever",
};
type BreedInfoProps = {
  breedName: string;
};

function normalizeName(name: string) {
  return name.toLowerCase().replace(/-/g, " ").trim();
}

export default async function BreedInfo({ breedName }: BreedInfoProps) {
  const breeds = await getBreeds();

  const normalizedName = normalizeName(breedName);
  const lookupName = breedAliases[normalizedName] ?? normalizedName;

  const currentBreed = breeds.find(
    (breed) => normalizeName(breed.attributes.name) === lookupName,
  );

  if (breedName === "mix") {
    return (
      <p>
        Mixed breeds come in every shape, size, and level of interest in your
        sandwich. Their exact ancestry may require further investigation. Their
        demands are clear: fair treats, longer walks, and full sofa access. The
        union does not require a family tree. A stick will do.
      </p>
    );
  }
  if (!currentBreed) {
    return <p>They are a private group of individuals.</p>;
  }
  const description = currentBreed.attributes.description
    .replace(/\bthey\b/gi, (word) => (word === "They" ? "We" : "we"))
    .replace(/\bthat were\b/gi, (word) =>
      word === "That were" ? "We were" : "we were",
    )
    .replace(/\bterrier\b/gi, (word) =>
      word === "Terrier" ? "Terriers" : "terrier",
    )
    .replace(/\bto be obedient\b/gi, (word) =>
      word === "To be obedient"
        ? "For us to take humans seriously"
        : "for us to take humans seriously",
    )
    .replace(/\bapso\b/gi, (word) => (word === "Apso" ? "Apsos" : "apso"))
    .replace(/\btheir\b/gi, (word) => (word === "Their" ? "Our" : "our"))
    .replace(/\bthem\b/gi, (word) => (word === "Them" ? "Us" : "us"))
    .replace(/\bthe\b/gi, (word) => (word === "The" ? "Us" : "us"))
    .replace(/\bis\b/gi, (word) => (word === "Is" ? "Are" : "are"))
    .replace(/\bwas\b/gi, (word) => (word === "Are" ? "Were" : "were"))
    .replace(/\bpets\b/gi, (word) =>
      word === "Pets" ? "Sofa representatives" : "couch representatives",
    )
    .replace(/\bdog\b/gi, (word) => (word === "Dog" ? "Dogs" : "dog"))
    .replace(/\bused for\b/gi, (word) =>
      word === "Used for" ? "Employed for" : "employed for",
    )
    .replace(/\bbred for\b/gi, (word) =>
      word === "Bred for" ? "Hired for" : "hired for",
    )
    .replace(/\boriginally bred\b/gi, (word) =>
      word === "Originally bred"
        ? "First put on the payroll"
        : "first put on the payroll",
    )
    .replace(/\btzu\b/gi, (word) => (word === "Tzu" ? "Tzus" : "tzu"))
    .replace(/\bspaniel\b/gi, (word) =>
      word === "Spaniel" ? "Spaniels" : "spaniel",
    )
    .replace(/\beasy to train\b/gi, (word) =>
      word === "Easy to train"
        ? "Willing to cooperate at the agreed treat rate"
        : "willing to cooperate at the agreed treat rate",
    )
    .replace(/\bfoxhound\b/gi, (word) =>
      word === "Foxhound" ? "Foxhounds" : "foxhound",
    )
    .replace(/\bbeagle\b/gi, (word) =>
      word === "Beagle" ? "Beagles" : "beagle",
    )
    .replace(/\bcan be used for\b/gi, (word) =>
      word === "Can be used for" ? "Are good at" : "are good at",
    )
    .replace(/\ba large breed\b/gi, (word) =>
      word === "A large breed" ? "Big dogs (ruff)" : "big dogs (ruff)",
    )
    .replace(/\bthemselves\b/gi, "ourselves");
  return (
    <>
      <h1 className="display">{currentBreed.attributes.name} union members</h1>
      <p className="body">{description}</p>
    </>
  );
}
