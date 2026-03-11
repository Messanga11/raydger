import { StatItem } from "@/design-system/components";

export function StatsSection() {
  return (
    <section className="border-y border-surface-border">
      <div className="mx-auto max-w-[1200px] px-5 md:px-[120px] py-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          <StatItem value="2" label="Adobe apps bridged" />
          <div className="hidden sm:block w-px h-[100px] bg-surface-border" />
          <StatItem value="9" label="Feature panels" />
          <div className="hidden sm:block w-px h-[100px] bg-surface-border" />
          <StatItem value="0" label="Cloud dependency" />
          <div className="hidden sm:block w-px h-[100px] bg-surface-border" />
          <StatItem value="∞" label="Time saved" />
        </div>
      </div>
    </section>
  );
}
