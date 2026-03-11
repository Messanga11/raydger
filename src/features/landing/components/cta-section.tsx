import { DSButton } from "@/design-system/components";

export function CtaSection() {
  return (
    <section className="relative px-5 md:px-[120px] py-[100px] overflow-hidden">
      {/* Concentric circles */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none opacity-50">
        <svg
          width="700"
          height="700"
          viewBox="0 0 700 700"
          fill="none"
          className="absolute inset-0"
        >
          <circle cx="350" cy="350" r="199.5" stroke="#00C617" opacity="0.5" />
          <circle cx="350" cy="350" r="349.5" stroke="#00C617" opacity="0.5" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] flex flex-col items-center text-center">
        <span className="font-satoshi text-lg font-bold text-primary uppercase mb-5">
          Get Started
        </span>
        <h2 className="font-heading text-[48px] md:text-[84px] font-bold leading-[1.07] text-white mb-5">
          Your Designs,{" "}
          <span className="text-primary">In Motion</span>
        </h2>
        <p className="max-w-[500px] font-satoshi text-lg font-normal leading-7 text-[#DCDCDC] mb-10">
          Download Raydger free. Feel very very free to support its development
          with a donation.
        </p>
        <div className="flex flex-wrap justify-center gap-[30px]">
          <DSButton variant="primary" icon="download">
            Download free
          </DSButton>
          <DSButton variant="secondary" icon="heart">
            Donate
          </DSButton>
          <DSButton variant="secondary" icon="doc">
            Read the docs
          </DSButton>
        </div>
      </div>
    </section>
  );
}
