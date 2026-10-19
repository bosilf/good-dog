"use client";

import { useRouter } from "next/navigation";

type BackButtonTypes = {
  text?: string;
  className?: string;
};

export default function BackButton({ text, className }: BackButtonTypes) {
  const router = useRouter();
  return (
    <button
      className={`transition-all duration-75 hover:cursor-pointer hover:text-amber-300 ${className}`}
      type="button"
      onClick={() => router.back()}
    >
      <span>← {text || "Back"}</span>
    </button>
  );
}
