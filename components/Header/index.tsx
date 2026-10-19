import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="inline-flex flex-col items-start justify-start self-stretch overflow-hidden bg-canvas px-6">
      <div className="inline-flex h-20 items-center justify-between self-stretch overflow-hidden">
        <Link
          aria-label="home page"
          href="/"
          className="size- inline-flex items-center justify-start gap-2.5 overflow-hidden"
        >
          <Image
            loading="eager"
            src="/logo.svg"
            alt="Logo"
            width={25}
            height={25}
          />
          <div className="justify-start font-['Nunito'] text-2xl font-extrabold text-indigo-950">
            Good Dog
          </div>
        </Link>
      </div>
    </header>
  );
}
