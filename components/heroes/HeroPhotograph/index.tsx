import Image, { StaticImageData } from "next/image";
import Biscuit from "@/public/images/biscuit.jpg";
import BadgeIcon from "@/public/images/heart.svg";

export type HeroPhotographProps = {
  img?: StaticImageData;
  title?: string;
  description?: string;
};

export default function HeroPhotograph({
  img,
  title,
  description,
}: HeroPhotographProps) {
  return (
    <section className="relative aspect-square w-full rounded-3xl sm:aspect-auto sm:self-stretch">
      <Image
        className="rounded-3xl object-cover"
        src={img || Biscuit}
        alt={title || "Doggie"}
        fill
        loading="eager"
        sizes="(min-width: 640px) 50vw, 100vw"
      />
      <div className="drop-shadow-1xl absolute bottom-0 flex w-72 flex-col items-start justify-start gap-1 rounded-2xl bg-amber-200 p-3.5 sm:bottom-5 sm:left-4">
        <h3 className="justify-start font-['Nunito'] text-2xl font-extrabold text-indigo-950">
          {title || "Say hi to the dog"}
        </h3>
        <p className="justify-start self-stretch font-['DM_Sans'] text-xs leading-4 font-normal text-indigo-950">
          {description || "One of our many hardworking dogs"}
        </p>
      </div>
      <figure className="absolute top-0 right-0 flex aspect-square origin-top-left rotate-12 flex-col items-center justify-center gap-1 overflow-hidden rounded-[100px] bg-purple-200 p-4 outline-4 -outline-offset-2 outline-purple-200 drop-shadow-2xl outline-dotted md:top-4.25 md:right-3">
        <div className="relative size-6">
          <Image src={BadgeIcon} alt="" className="object-contain" />
        </div>
        <p className="justify-start text-center font-['Nunito'] text-xs font-extrabold text-indigo-950 uppercase">
          ALL PAWS
          <br />
          Unite
        </p>
      </figure>
    </section>
  );
}
