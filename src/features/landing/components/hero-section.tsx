import { DSButton } from "@/design-system/components";
import { PlayIcon } from "@/design-system/icons";

export function HeroSection() {
  return (
    <section className="px-5 md:px-[120px] pt-20 pb-0">
      <div className="mx-auto max-w-[1200px]">
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 backdrop-blur-[6px] px-5 h-10 mb-[100px]">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="font-satoshi text-sm font-medium text-primary">
            ADOBE EXTENSION · FREE
          </span>
        </div>

        {/* Heading + description */}
        <div className="max-w-[876px] mb-[100px]">
          <h1 className="font-heading text-[48px] md:text-[84px] font-bold leading-[1.07] mb-10 text-white">
            Design anywhere, animate in
            <br />
            <span className="text-primary">After Effects</span>
          </h1>
          <p className="max-w-[600px] font-satoshi text-lg font-normal leading-7 text-[#DCDCDC] mb-[40px]">
            Raydger connects Illustrator directly to After Effects — so your
            assets arrive ready to animate, with zero manual re-linking. Figma
            and Photoshop integrations coming soon.
          </p>
          <div className="flex flex-wrap gap-[30px]">
            <DSButton variant="primary" icon="download">
              Download free
            </DSButton>
            <DSButton variant="secondary" icon="arrow">
              Explore features
            </DSButton>
          </div>
        </div>

        {/* Video preview */}
        <div className="relative w-full max-w-[1200px] aspect-[1200/674] bg-surface border border-card-border rounded-[30px] flex items-center justify-center mb-0">
          <PlayIcon />
        </div>
      </div>
    </section>
  );
}
