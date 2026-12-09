import {
  RippleButton,
  RippleButtonRipples,
} from "@animate-ui/react/primitives/buttons/ripple";
import Link from "next/link";

export type HeroProps = {
  title?: string;
  tag?: string;
  description?: string;
};

export default function HeroMessage({ title, tag, description }: HeroProps) {
  return (
    <section className="inline-flex h-fit w-full flex-col items-start justify-start gap-5 overflow-hidden">
      <p className="tag">{tag || "Your dog's new favorite people."}</p>
      <h1 className="display text-balance">
        {title || "Life's better with a happy dog."}
      </h1>
      <p className="body">
        {description ||
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut aliquam lacinia, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc."}
      </p>
      <div className="flex w-full flex-col gap-2 sm:flex-row">
        <RippleButton className="button">
          <Link href="/join">Join the pack union</Link>
          <RippleButtonRipples color="white" />
        </RippleButton>
        <Link
          href="/team"
          className="mx-auto my-auto inline-flex h-11 items-center justify-center self-stretch overflow-hidden font-sans text-base font-semibold text-indigo-950 md:mx-0"
        >
          Meet Good Dog ↗
        </Link>
      </div>
      <div className="inline-flex flex-col items-start justify-start gap-1 self-stretch overflow-hidden">
        <div className="justify-start font-['Inter'] text-lg font-normal text-indigo-600">
          ★★★★★
        </div>
        <div className="justify-start font-['DM_Sans'] text-xs font-normal text-indigo-950">
          5/5 from very happy dogs
        </div>
      </div>
    </section>
  );
}
