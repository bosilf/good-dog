"use client";

import Image from "next/image";
import names from "@/data/names.json";
import quotes from "@/data/quotes.json";
import { useCallback, useEffect, useState } from "react";
import {
  getRandomDogs,
  getBreedName,
  getBreedUrl,
} from "@/services/dogService";
import Link from "next/link";
import {
  RippleButtonRipples,
  RippleButton,
} from "../animate-ui/primitives/buttons/ripple";

export default function DogGallery() {
  type Dog = {
    url: string;
    name: string;
    quote: string;
  };

  const loadDogTestimonials = useCallback(async (): Promise<Dog[]> => {
    const images = await getRandomDogs();

    return images.map((url) => ({
      url,
      name: names[Math.floor(Math.random() * names.length)],
      quote: quotes[Math.floor(Math.random() * quotes.length)],
    }));
  }, []);
  const [isLoading, setIsLoading] = useState(false);
  const [dogs, setDogs] = useState<Dog[]>([]);
  const [error, setError] = useState("");

  async function handleNewDogs() {
    setIsLoading(true);
    setError("");

    try {
      const newDogs = await loadDogTestimonials();
      setDogs(newDogs);
    } catch {
      setError("Could not load new dogs");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function loadInitialDogs() {
      try {
        const newDogs = await loadDogTestimonials();
        if (active) setDogs(newDogs);
      } catch {
        if (active) setError("Could not load dogs");
      }
    }

    void loadInitialDogs();

    return () => {
      active = false;
    };
  }, [loadDogTestimonials]);

  return (
    <section className="flex w-full flex-col gap-3">
      {error && <p role="status">{error}</p>}
      <ul className="grid-rows-auto grid grid-cols-1 gap-4 sm:grid-cols-4 lg:grid-cols-3">
        {dogs.map(({ url, name, quote }, index) => (
          <li
            key={`${url}-${index}`}
            className="col-span-1 aspect-4/5 w-full sm:col-span-3 sm:even:col-start-2 lg:col-span-1 lg:even:col-start-auto"
          >
            <figure className="grid h-full grid-rows-[1fr_auto] overflow-hidden rounded-3xl bg-stone-50">
              <div className="relative bg-accent">
                <Image
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                  src={url}
                  alt={getBreedName(url)}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="flex h-fit flex-col gap-2 p-6">
                <div className="justify-start self-stretch font-['DM_Sans'] text-xs leading-4 font-semibold text-indigo-600 uppercase">
                  <Link
                    className="hover:underline"
                    href={`/${getBreedUrl(url)}`}
                  >
                    {getBreedName(url)}
                  </Link>{" "}
                  / {name}
                </div>
                <h3 className="flex justify-start gap-1 self-stretch font-['Nunito'] text-3xl leading-8 font-extrabold text-indigo-950">
                  {quote}
                </h3>
              </div>
            </figure>
          </li>
        ))}
      </ul>
      <RippleButton
        className="button"
        onClick={handleNewDogs}
        disabled={isLoading}
      >
        {isLoading ? "Loading testimonials..." : "Load new testimonials"}
        <RippleButtonRipples />
      </RippleButton>
    </section>
  );
}
