import Image from "next/image";
import Astrid from "@/public/images/astrid.png";
import {
  RippleButton,
  RippleButtonRipples,
} from "@animate-ui/react/primitives/buttons/ripple";
import Link from "next/link";

export default function Join() {
  return (
    <section className="grid w-full gap-3 bg-accent px-7 py-8 md:grid-cols-[2fr_1fr]">
      <div className="m-auto flex max-w-200 flex-col items-start justify-start gap-6 self-stretch overflow-hidden">
        <p className="eyebrow-light">HERE’S TO MORE GOOD DOG DAYS</p>
        <h2 className="heading-light">
          You’ve been good. We’ll take it from here.
        </h2>
        <p className="body-light">
          Join dogs everywhere demanding fair treatment and an explanation for
          the vacuum cleaner.
        </p>
        <RippleButton className="button-white">
          <Link href="/join">Join your local union</Link>
          <RippleButtonRipples color="white" />
        </RippleButton>
      </div>
      <div className="aspect relative m-auto aspect-square h-60">
        <Image
          className="w-full rounded-full object-cover"
          src={Astrid}
          alt=""
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
    </section>
  );
}
