import { cn } from "@/lib/utils";
import {
  DownloadIcon,
  HeartIcon,
  ArrowRightIcon,
  DocIcon,
  SectionIcon,
} from "@/design-system/icons";

/* ─── Buttons ─── */

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  icon?: "download" | "heart" | "arrow" | "doc";
  className?: string;
  onClick?: () => void;
}

const iconMap = {
  download: DownloadIcon,
  heart: HeartIcon,
  arrow: ArrowRightIcon,
  doc: DocIcon,
};

export function DSButton({
  children,
  variant = "primary",
  icon,
  className,
  onClick,
}: ButtonProps) {
  const IconComponent = icon ? iconMap[icon] : null;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full px-6 h-[52px] font-satoshi text-base font-medium whitespace-nowrap transition-opacity hover:opacity-90",
        variant === "primary" &&
          "bg-primary text-background",
        variant === "secondary" &&
          "bg-background border border-[#464646] text-[#BDBDBD]",
        className,
      )}
    >
      {IconComponent && (
        <IconComponent
          className={cn(
            "w-6 h-6 shrink-0",
            variant === "primary" ? "text-[#040404]" : "text-[#BDBDBD]",
          )}
        />
      )}
      {children}
    </button>
  );
}

/* ─── Section Header ─── */

interface SectionHeaderProps {
  label: string;
  title: string;
  className?: string;
}

export function SectionHeader({ label, title, className }: SectionHeaderProps) {
  return (
    <div className={cn("max-w-[500px]", className)}>
      <div className="flex items-center gap-3 mb-5">
        <SectionIcon />
        <span className="font-satoshi text-lg font-bold uppercase text-primary leading-7">
          {label}
        </span>
      </div>
      <h2 className="font-heading text-5xl font-bold leading-[62px] text-white">
        {title}
      </h2>
    </div>
  );
}

/* ─── Badge ─── */

interface BadgeProps {
  children: React.ReactNode;
  variant?: "new" | "improved" | "fixed" | "latest" | "beta" | "alpha";
}

export function DSBadge({ children, variant = "new" }: BadgeProps) {
  const styles = {
    new: "bg-[#002905] text-primary",
    improved: "bg-[rgba(90,30,230,0.3)] text-[#865AED]",
    fixed: "bg-[rgba(255,154,0,0.1)] text-[#FF9A00]",
    latest:
      "bg-[rgba(0,198,23,0.06)] border border-primary text-primary rounded-full px-5 py-2.5",
    beta: "bg-[rgba(90,30,230,0.1)] border border-[#865AED] text-[#865AED] rounded-full px-5 py-2.5",
    alpha:
      "bg-[#232323] border border-[#989898] text-[#989898] rounded-full px-5 py-2.5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-satoshi text-sm font-bold leading-[22px] whitespace-nowrap",
        variant === "latest" || variant === "beta" || variant === "alpha"
          ? styles[variant]
          : cn("rounded-md px-2.5 py-1", styles[variant]),
      )}
    >
      {children}
    </span>
  );
}

/* ─── Feature Card (How it Works) ─── */

interface StepCardProps {
  number: string;
  title: string;
  description: string;
  bgSvg?: React.ReactNode;
}

export function StepCard({ number, title, description, bgSvg }: StepCardProps) {
  return (
    <div className="relative flex-1 h-[400px] overflow-hidden bg-background border border-[#323232] rounded-[20px]">
      {bgSvg && (
        <div className="absolute bottom-0 right-0 opacity-100 pointer-events-none">
          {bgSvg}
        </div>
      )}
      <span className="absolute left-[30px] top-[30px] font-heading text-[56px] font-bold leading-[72px] text-primary">
        {number}
      </span>
      <div className="absolute left-[30px] top-[132px] max-w-[327px]">
        <h3 className="font-satoshi text-2xl font-bold leading-[34px] text-white mb-5">
          {title}
        </h3>
        <p className="font-satoshi text-lg font-normal leading-7 text-[#DCDCDC]">
          {description}
        </p>
      </div>
    </div>
  );
}

/* ─── Feature Panel Card ─── */

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <div className="group relative flex-1 min-w-[285px] h-[420px] overflow-hidden bg-surface rounded-[30px] transition-transform duration-300 ease-out hover:-translate-y-[5px]">
      {/* Glow — visible on hover */}
      <div className="absolute bottom-0 left-0 w-full h-[231px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 285 231"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#glow_fc)">
            <circle cx="143" cy="250" r="100" fill="#00C617" />
          </g>
          <defs>
            <filter
              id="glow_fc"
              x="-107"
              y="0"
              width="500"
              height="500"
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
                stdDeviation="75"
                result="effect1_foregroundBlur"
              />
            </filter>
          </defs>
        </svg>
      </div>
      {/* Icon container — border by default, solid green on hover */}
      <div className="w-[120px] h-[120px] rounded-[20px] flex items-center justify-center absolute left-[30px] top-[30px] bg-surface border border-primary transition-colors duration-300 group-hover:bg-primary group-hover:border-primary">
        {icon}
      </div>
      <div className="absolute left-[30px] top-[170px] max-w-[225px]">
        <h3 className="font-satoshi text-2xl font-bold leading-[34px] text-white mb-2">
          {title}
        </h3>
        <p className="font-satoshi text-lg font-normal leading-7 text-[#DCDCDC]">
          {description}
        </p>
      </div>
    </div>
  );
}

/* ─── Why Raydger Card ─── */

interface WhyCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function WhyCard({ icon, title, description }: WhyCardProps) {
  return (
    <div className="group relative flex-1 min-h-[350px] overflow-hidden bg-background border border-[#323232] rounded-[30px] transition-transform duration-300 ease-out hover:-translate-y-[5px]">
      {/* Glow — visible on hover */}
      <div className="absolute bottom-0 left-0 w-full h-[231px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 285 231"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#glow_wc)">
            <circle cx="143" cy="250" r="100" fill="#00C617" />
          </g>
          <defs>
            <filter
              id="glow_wc"
              x="-107"
              y="0"
              width="500"
              height="500"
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
                stdDeviation="75"
                result="effect1_foregroundBlur"
              />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute left-10 top-10">{icon}</div>
      <div className="absolute left-10 top-[172px] max-w-[505px]">
        <h3 className="font-satoshi text-2xl font-bold leading-[34px] text-white mb-5">
          {title}
        </h3>
        <p className="font-satoshi text-lg font-normal leading-7 text-[#DCDCDC]">
          {description}
        </p>
      </div>
    </div>
  );
}

/* ─── Stat Item ─── */

interface StatProps {
  value: string;
  label: string;
}

export function StatItem({ value, label }: StatProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="font-heading text-5xl font-bold leading-[62px] text-primary">
        {value}
      </span>
      <span className="font-satoshi text-lg font-normal leading-7 text-[#DCDCDC]">
        {label}
      </span>
    </div>
  );
}

/* ─── Testimonial Card ─── */

interface TestimonialProps {
  quote: string;
  initials: string;
  name: string;
  role: string;
}

export function TestimonialCard({
  quote,
  initials,
  name,
  role,
}: TestimonialProps) {
  return (
    <div className="relative w-full max-w-[345px] h-[260px] bg-surface backdrop-blur-[25px] rounded-[20px] p-5 flex flex-col justify-between overflow-hidden">
      {/* Quotation mark background */}
      <svg
        width="80"
        height="64"
        viewBox="0 0 80 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-4 right-4 opacity-10 pointer-events-none"
      >
        <path
          d="M0 40.32C0 50.56 5.44 58.24 16 64L20.16 56.32C14.4 53.44 10.88 48.96 10.88 43.52V40.32H32V8.32H0V40.32ZM48 40.32C48 50.56 53.44 58.24 64 64L68.16 56.32C62.4 53.44 58.88 48.96 58.88 43.52V40.32H80V8.32H48V40.32Z"
          fill="#00C617"
        />
      </svg>
      <p className="relative z-10 font-satoshi text-lg font-normal leading-7 text-white">
        {quote}
      </p>
      <div className="flex items-center gap-3">
        <div className="w-[50px] h-[50px] rounded-full border border-primary flex items-center justify-center">
          <span className="font-mono text-xl font-bold text-white">
            {initials}
          </span>
        </div>
        <div>
          <p className="font-mono text-base font-bold leading-6 text-white">
            {name}
          </p>
          <p className="font-mono text-xs font-normal leading-[18px] text-[#656565]">
            {role}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Changelog Entry ─── */

interface ChangelogItemProps {
  badge: "new" | "improved" | "fixed";
  text: string;
}

export function ChangelogItem({ badge, text }: ChangelogItemProps) {
  const badgeLabels = { new: "NEW", improved: "IMPROVED", fixed: "FIXED" };
  return (
    <div className="flex items-center gap-4">
      <DSBadge variant={badge}>{badgeLabels[badge]}</DSBadge>
      <span className="font-satoshi text-lg font-normal leading-7 text-[#989898]">
        {text}
      </span>
    </div>
  );
}
