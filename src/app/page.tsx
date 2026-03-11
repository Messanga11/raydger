import { Navbar } from "@/features/landing/components/navbar";
import { HeroSection } from "@/features/landing/components/hero-section";
import { HowItWorksSection } from "@/features/landing/components/how-it-works-section";
import { FeaturePanelsSection } from "@/features/landing/components/feature-panels-section";
import { WhyRaydgerSection } from "@/features/landing/components/why-raydger-section";
import { StatsSection } from "@/features/landing/components/stats-section";
import { ChangelogSection } from "@/features/landing/components/changelog-section";
import { TestimonialsSection } from "@/features/landing/components/testimonials-section";
import { CtaSection } from "@/features/landing/components/cta-section";
import { Footer } from "@/features/landing/components/footer";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden bg-background">
      {/* Grid + glow background — sticky behind content */}
      <div className="sticky top-0 inset-x-0 h-[504px] z-0">
        <GridBackground />
        <div className="absolute inset-x-0 bottom-0 h-[422px] bg-gradient-to-t from-background to-transparent" />
        <GreenGlow />
      </div>

      <div className="relative z-10 -mt-[504px]">
        <Navbar />
        <HeroSection />
        <HowItWorksSection />
        <div className="w-full h-px bg-surface-border" />
        <FeaturePanelsSection />
        <div className="w-full h-px bg-surface-border" />
        <WhyRaydgerSection />
        <StatsSection />
        <ChangelogSection />
        <TestimonialsSection />
        <CtaSection />
        <Footer />
      </div>
    </div>
  );
}

function GridBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-[502px]"
      preserveAspectRatio="none"
      viewBox="0 0 1440 503"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 418.338H1440M0 334.667H1440M0 251.005H1440M0 167.333H1440M0 83.6717H1440M1355.29 0V502M1270.59 0V502M1185.88 0V502M1101.18 0V502M1016.46 0V502M931.758 0V502M847.053 0V502M762.348 0V502M677.642 0V502M592.937 0V502M508.232 0V502M423.527 0V502M338.821 0V502M254.116 0V502M169.411 0V502M84.7053 0V502M0 0H1440V502H0V0Z"
        stroke="#002905"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

function GreenGlow() {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 -top-[400px] w-[1440px] h-[804px] z-[1] pointer-events-none">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 804"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <g opacity="0.4" filter="url(#glow_hero)">
          <circle cx="720" cy="42" r="242" fill="#00C617" />
        </g>
        <defs>
          <filter
            id="glow_hero"
            x="-42"
            y="-720"
            width="1524"
            height="1524"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="260"
              result="effect1_foregroundBlur"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
