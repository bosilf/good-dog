import Border from "@/components/Border";
import BackButton from "@/components/buttons/BackButton";
import Image from "next/image";

type Team = {
  name: string;
  breed: string;
  occupation: string;
  image: string;
};

const teammates: Team[] = [
  {
    name: "astrid",
    breed: "standard poodle",
    occupation: "Founder & CEO",
    image: "astrid-2.jpeg",
  },
  {
    name: "bobo",
    breed: "lagotto romagnolo",
    occupation: "Senior Scent-Developer",
    image: "bobo-2.jpeg",
  },
  {
    name: "milo",
    breed: "Cocker Spaniel",
    occupation: "Old Man",
    image: "milo.jpeg",
  },
  {
    name: "rey",
    breed: "wachtelhund",
    occupation: "Hunting Dog",
    image: "rey.jpeg",
  },
  {
    name: "cesar",
    breed: "jack russel",
    occupation: "Spot-Market Trader",
    image: "cesar.jpeg",
  },
  {
    name: "franzi",
    breed: "breton",
    occupation: "Might be on drugs",
    image: "franzi.jpeg",
  },
  {
    name: "alfie",
    breed: "english cocker spaniel",
    occupation: "Still figuring out his angles",
    image: "alfie.jpeg",
  },
  {
    name: "sigge",
    breed: "pug",
    occupation: "Doing his best to breathe",
    image: "sigge.jpeg",
  },
];

export default function TeamPage() {
  return (
    <main className="flex-1">
      <Border />
      <section className="section">
        <BackButton />
        <h1 className="display max-w-200">Meet your representatives</h1>
        <p className="max-w-200">
          Good listeners. Experienced negotiators. Occasionally distracted by
          pigeons. Our team is here to support the pack and make sure every dog
          gets a fair deal, from longer walks to properly compensated fetch. Our
          door is always open. We’re still learning how handles work.
        </p>
      </section>
      <section className="section z-2 bg-surface-yellow">
        <div className="tag inline-flex h-9 gap-2">
          <Image
            src="/images/heart-paw.svg"
            alt=""
            width={15}
            height={15}
            className="h-full"
          />
          <p className="m-auto">Family-pets and other dogs I know</p>
        </div>
        <ul className="grid w-full gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {teammates &&
            teammates.map((teammate) => (
              <li
                className="w-full overflow-hidden rounded-3xl bg-stone-50"
                key={teammate.name}
              >
                <div className="relative h-60 w-full">
                  <Image
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                    loading="eager"
                    alt={teammate.name}
                    src={
                      teammate.image
                        ? `/images/${teammate.image}`
                        : "/images/bobo.jpeg"
                    }
                  />
                </div>
                <div className="flex flex-col gap-2 p-6">
                  <p className="eyebrow">{teammate.breed}</p>
                  <h3 className="subheading capitalize">{teammate.name}</h3>
                  <p>{teammate.occupation}</p>
                </div>
              </li>
            ))}
        </ul>
      </section>
    </main>
  );
}
