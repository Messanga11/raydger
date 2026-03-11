import { SectionHeader, StepCard } from "@/design-system/components";

export function HowItWorksSection() {
  return (
    <section className="px-5 md:px-[120px] py-20">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader
          label="How it works"
          title="Three steps. One extension."
          className="mb-20"
        />

        <div className="flex flex-col md:flex-row gap-5">
          <StepCard
            number="01"
            title="Design in your tool"
            description="Build your artwork in Illustrator. Use Raydger's source panel to organise layers, structure groups, and prep everything before the handoff."
            bgSvg={<Step1Bg />}
          />
          <StepCard
            number="02"
            title="Transfer in one click"
            description="Hit Transfer. Raydger sends your artwork straight into After Effects — shapes, paths, text, and layer structure all intact, nothing lost in translation."
            bgSvg={<Step2Bg />}
          />
          <StepCard
            number="03"
            title="Animate in After Effects"
            description="Your assets land as AE-native layers, ready to animate immediately. Use Raydger's AE panel to manage motion, text, layers, and utilities in one place."
            bgSvg={<Step3Bg />}
          />
        </div>
      </div>
    </section>
  );
}

function Step1Bg() {
  return (
    <svg
      width="204"
      height="209"
      viewBox="0 0 204 209"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute right-0 bottom-0 w-[200px] h-auto opacity-60"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M149.282 53.4097L220.317 181.283C223.708 187.368 223.48 194.82 219.748 200.69L192.89 242.892H98.0862L71.2283 200.69C67.4965 194.82 67.2685 187.368 70.659 181.283L141.695 53.4097V152.113C130.233 153.935 121.454 163.866 121.454 175.846C121.454 189.117 132.219 199.883 145.49 199.883C158.761 199.883 169.527 189.117 169.527 175.846C169.527 163.866 160.747 153.935 149.286 152.113L149.282 53.4097ZM145.486 159.4C154.557 159.4 161.932 166.763 161.932 175.846C161.932 184.929 154.557 192.292 145.486 192.292C136.416 192.292 129.04 184.929 129.04 175.846C129.04 166.763 136.416 159.4 145.486 159.4Z"
        fill="#161616"
      />
    </svg>
  );
}

function Step2Bg() {
  return (
    <svg
      width="212"
      height="227"
      viewBox="0 0 212 227"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute right-0 bottom-0 w-[200px] h-auto opacity-60"
    >
      <path
        d="M286.26 4.86603C281.713 0.17869 274.893 -1.28113 268.892 1.18322L24.8129 91.0593C11.264 96.4162 11.6537 117.308 25.3975 122.169L125.397 159.532C128.67 156.171 218.186 63.8589 224.814 57.0397C227.815 53.9461 232.648 53.9461 235.648 57.0397C238.649 60.1333 238.649 65.1154 235.648 68.2089L136.231 170.702L172.513 273.822C177.033 287.897 197.792 288.419 202.806 274.076L289.79 22.9579C292.206 16.7439 290.842 9.67273 286.256 4.86506L286.26 4.86603Z"
        fill="#161616"
      />
    </svg>
  );
}

function Step3Bg() {
  return (
    <svg
      width="226"
      height="214"
      viewBox="0 0 226 214"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute right-0 bottom-0 w-[200px] h-auto opacity-60"
    >
      <path
        d="M105.204 300C133.328 300 159.759 288.719 179.629 268.234C198.565 248.712 209.505 222.824 210.437 195.294C211.369 164.818 200.43 136.225 179.629 114.781C158.827 93.337 131.114 82.0822 101.488 83.0233C74.8246 83.9825 49.7131 95.2604 30.7793 114.781C-10.2598 157.089 -10.2598 225.926 30.7793 268.234C50.6484 288.719 77.08 300 105.204 300Z"
        fill="#161616"
      />
    </svg>
  );
}
