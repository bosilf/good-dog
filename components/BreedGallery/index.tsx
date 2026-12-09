"use client";

import { useState } from "react";
import DogCard from "@/components/cards/DogCard";
import {
  RippleButton,
  RippleButtonRipples,
} from "@animate-ui/react/primitives/buttons/ripple"

type BreedGalleryProps = {
  dogs: {
    image: string;
    name: string;
  }[];
};

export default function BreedGallery({ dogs }: BreedGalleryProps) {
  const [visibleCount, setVisibleCount] = useState(9);
  const visibleDogs = dogs.slice(0, visibleCount);

  function showMore() {
    setVisibleCount((current) => Math.min(current + 9, dogs.length));
  }

  return (
    <section className="section bg-surface-violet">
      <h2 className="heading">Meet them</h2>
      <ul className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {visibleDogs.map((dog) => (
          <DogCard key={dog.image} breed={dog.name} image={dog.image} />
        ))}
      </ul>
      <p>
        Showing {visibleDogs.length} of {dogs.length}
      </p>
      {visibleCount < dogs.length && (
        <RippleButton className="button" onClick={showMore}>
          Show more
          <RippleButtonRipples color="white" />
        </RippleButton>
      )}
    </section>
  );
}
