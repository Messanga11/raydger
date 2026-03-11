import { RaydgerLogo } from "@/design-system/icons";

export function Footer() {
  return (
    <footer className="border-t border-surface-border">
      <div className="mx-auto max-w-[1440px] px-5 md:px-[120px] h-[100px] flex items-center justify-between">
        <RaydgerLogo className="w-[166px] h-10 shrink-0" />
        <p className="hidden md:block font-satoshi text-base font-normal text-[#656565]">
          &copy; 2025 Raydger. Free to use.
        </p>
        <div className="flex items-center gap-10">
          <a
            href="#"
            className="font-satoshi text-base font-normal text-[#656565] hover:text-white transition-colors"
          >
            Changelog
          </a>
          <a
            href="#"
            className="font-satoshi text-base font-normal text-[#656565] hover:text-white transition-colors"
          >
            Docs
          </a>
          <a
            href="#"
            className="font-satoshi text-base font-normal text-[#656565] hover:text-white transition-colors"
          >
            Donate
          </a>
        </div>
      </div>
    </footer>
  );
}
