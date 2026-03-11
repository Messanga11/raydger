import {
  SectionHeader,
  DSBadge,
  ChangelogItem,
} from "@/design-system/components";

export function ChangelogSection() {
  return (
    <section className="px-5 md:px-[120px] py-[100px]">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader label="Changelog" title="What's new" className="mb-20" />

        <div className="flex flex-col gap-[30px]">
          {/* v1.0.0 */}
          <div className="flex flex-col md:flex-row rounded-[30px] overflow-hidden">
            <div className="md:w-[300px] bg-surface p-10 flex flex-col justify-between min-h-[300px]">
              <div>
                <p className="font-satoshi text-[40px] font-black leading-[56px] text-white mb-2.5">
                  v1.0.0
                </p>
                <DSBadge variant="latest">LATEST</DSBadge>
              </div>
              <p className="font-satoshi text-lg font-normal leading-7 text-[#989898]">
                April 2026
              </p>
            </div>
            <div className="flex-1 bg-surface border border-surface-border p-10">
              <h3 className="font-satoshi text-2xl font-bold leading-[34px] text-white mb-[70px]">
                Initial release — Raydger is live
              </h3>
              <div className="flex flex-col gap-5">
                <ChangelogItem
                  badge="new"
                  text="Full Illustrator panel: Transfer, Layers, Utilities, Export"
                />
                <ChangelogItem
                  badge="new"
                  text="Full After Effects panel: Transfer, Motion, Text, Layers, Utilities"
                />
                <ChangelogItem
                  badge="new"
                  text="One-click asset transfer from Illustrator to After Effects"
                />
                <ChangelogItem
                  badge="new"
                  text="Layer hierarchy preserved end-to-end"
                />
                <ChangelogItem
                  badge="new"
                  text="Text layer sync with font and style fidelity"
                />
                <ChangelogItem
                  badge="new"
                  text="Batch layer utilities in both apps"
                />
                <ChangelogItem
                  badge="new"
                  text="SVG, PDF, PNG export from the Illustrator panel"
                />
              </div>
            </div>
          </div>

          {/* v0.9.0 */}
          <div className="flex flex-col md:flex-row rounded-[30px] overflow-hidden">
            <div className="md:w-[300px] bg-surface p-10 flex flex-col justify-between min-h-[300px]">
              <div>
                <p className="font-satoshi text-[40px] font-black leading-[56px] text-white mb-2.5">
                  v0.9.0
                </p>
                <DSBadge variant="beta">BETA</DSBadge>
              </div>
              <p className="font-satoshi text-lg font-normal leading-7 text-[#989898]">
                April 2026
              </p>
            </div>
            <div className="flex-1 bg-surface border border-surface-border p-10">
              <h3 className="font-satoshi text-2xl font-bold leading-[34px] text-white mb-[70px]">
                Public beta — stress-tested and stabilised
              </h3>
              <div className="flex flex-col gap-5">
                <ChangelogItem
                  badge="improved"
                  text="Transfer engine rewritten for reliability across large documents"
                />
                <ChangelogItem
                  badge="improved"
                  text="Layers panel now handles nested groups up to 8 levels deep"
                />
                <ChangelogItem
                  badge="fixed"
                  text="Fixed text layer encoding bug for non-Latin character sets"
                />
                <ChangelogItem
                  badge="fixed"
                  text="Fixed occasional silent fail on AE panel open in CC 2024"
                />
                <ChangelogItem
                  badge="new"
                  text="Export panel added to the Illustrator side"
                />
              </div>
            </div>
          </div>

          {/* v0.5.0 */}
          <div className="flex flex-col md:flex-row rounded-[30px] overflow-hidden">
            <div className="md:w-[300px] bg-surface p-10 flex flex-col justify-between min-h-[300px]">
              <div>
                <p className="font-satoshi text-[40px] font-black leading-[56px] text-white mb-2.5">
                  v0.5.0
                </p>
                <DSBadge variant="alpha">ALPHA</DSBadge>
              </div>
              <p className="font-satoshi text-lg font-normal leading-7 text-[#989898]">
                April 2026
              </p>
            </div>
            <div className="flex-1 bg-surface border border-surface-border p-10">
              <h3 className="font-satoshi text-2xl font-bold leading-[34px] text-white mb-[70px]">
                Alpha — proof of concept
              </h3>
              <div className="flex flex-col gap-5">
                <ChangelogItem
                  badge="new"
                  text="Basic transfer prototype: paths and groups only"
                />
                <ChangelogItem
                  badge="new"
                  text="Minimal Illustrator panel with Transfer button"
                />
                <ChangelogItem
                  badge="new"
                  text="Minimal After Effects receiver panel"
                />
                <ChangelogItem
                  badge="fixed"
                  text="Resolved layer-naming collision on duplicate artboard names"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
