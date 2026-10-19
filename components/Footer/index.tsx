import Image from "next/image";
import Logo from "@/public/paw-light.svg";

export default function Footer() {
  return (
    <footer className="inline-flex flex-col items-start justify-start gap-9 self-stretch overflow-hidden bg-indigo-950 px-6 pt-12 pb-7">
      <div className="flex flex-col items-start justify-start gap-5 self-stretch overflow-hidden">
        <div className="size- inline-flex items-center justify-start gap-2 overflow-hidden">
          <Image
            src={Logo}
            alt="Logo"
            width={25}
            height={25}
            className="size-9"
          />
          <div className="justify-start font-['Nunito'] text-5xl font-extrabold text-white">
            Good Dog
          </div>
        </div>
        <div className="justify-start self-stretch font-['DM_Sans'] text-base leading-6 font-normal text-pretty text-white/80">
          For good dogs and the people who love them.
        </div>
        <a
          href="mailto:emelie.boman@hotmail.com?subject=Good Dog"
          className="justify-start font-['DM_Sans'] text-base font-normal text-white"
        >
          hello@gooddog.example
        </a>
      </div>
      <div className="flex flex-col items-start justify-start gap-5 self-stretch overflow-hidden border-t border-white/25 pt-6">
        <div className="justify-start self-stretch font-['DM_Sans'] text-xs font-normal text-white/60">
          © 2026 Good Dog. All paws welcome.
        </div>
      </div>
    </footer>
  );
}
