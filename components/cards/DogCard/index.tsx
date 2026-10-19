import Image from "next/image";
import Biscuit from "@/public/images/biscuit.jpg";

export type DogCardProps = {
  breed?: string;
  subBreed?: string;
  image?: string;
};

export default function DogCard({ breed, image }: DogCardProps) {
  return (
    <article className="inline-flex flex-col items-start justify-start self-stretch overflow-hidden rounded-3xl bg-stone-50">
      <div className="relative aspect-square w-full self-stretch">
        <Image
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="w-full object-cover"
          src={image || Biscuit}
          alt="Dog"
        />
      </div>
      <div className="flex flex-col items-start justify-start gap-3.5 self-stretch overflow-hidden p-6">
        <div className="justify-start self-stretch font-['Nunito'] text-3xl leading-8 font-extrabold text-indigo-950">
          {breed}
        </div>
      </div>
    </article>
  );
}
