import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-porcelain px-6 py-24 text-obsidian">
      <div className="max-w-lg text-center">
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-oxblood">
          404 — Showroom Entry Not Found
        </p>
        <h1 className="mt-4 font-serif text-5xl font-light tracking-tight sm:text-6xl">
          Return to the Digital Showroom.
        </h1>
        <p className="mt-5 font-sans text-sm leading-relaxed text-obsidian/75">
          THE MIST is presented as a curated single-page showroom experience.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="bg-obsidian px-7 py-3.5 font-sans text-xs uppercase tracking-[0.2em] text-porcelain transition-colors duration-[var(--dur-instant)] hover:bg-oxblood"
          >
            Enter Showroom
          </Link>
        </div>
      </div>
    </main>
  );
}
