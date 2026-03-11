"use client";

import { RaydgerLogo, HeartIcon } from "@/design-system/icons";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full px-5 md:px-[120px] pt-[50px] pb-4">
      <nav className="mx-auto max-w-[1200px] h-[92px] bg-white/6 backdrop-blur-[10px] rounded-[90px] flex items-center justify-between px-5 md:px-8">
        <RaydgerLogo className="w-[166px] h-10 shrink-0" />

        <div className="hidden md:flex items-center gap-10">
          <a
            href="#"
            className="font-satoshi text-base font-medium text-white border-b border-white pb-0.5"
          >
            Home
          </a>
          <a
            href="#"
            className="font-satoshi text-base font-normal text-[#989898] hover:text-white transition-colors"
          >
            Docs
          </a>
        </div>

        <button
          type="button"
          className="hidden md:inline-flex items-center gap-2.5 bg-primary text-background rounded-full h-[52px] px-6 font-satoshi text-base font-medium hover:opacity-90 transition-opacity"
        >
          <HeartIcon className="w-6 h-6 text-[#040404]" />
          Donate
        </button>
      </nav>
    </header>
  );
}
