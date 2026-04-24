import React from "react";

const features = [
  { icon: <img src="/assets/globe.svg" alt="Globe" className="w-6 h-6" />, title: "Globally Accepted", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod" },
  { icon: <img src="/assets/key.svg" alt="Key" className="w-6 h-6" />, title: "Biometric Integrated", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod" },
  { icon: <img src="/assets/lock.svg" alt="Lock" className="w-6 h-6" />, title: "Fully Secured", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod" },
];

const FeaturesGrid = () => {
  return (
    <div className="px-4 py-5 bg-white md:px-8 md:py-5 lg:px-20 lg:py-10">
      {/* Section header */}
      <div className="text-center">
        <h2 className="mx-auto max-w-[300px] text-[28px] font-manrope leading-tight tracking-tight text-ink-900
          md:max-w-[500px] md:text-[38px]
          xl:max-w-[600px] xl:text-[44px]">
          Elevating Card Programs with Cutting-Edge Technology
        </h2>
        <p className="mx-auto mt-4 max-w-[280px] text-[12px] font-inter leading-relaxed text-Neutral-400
          md:max-w-[440px] md:text-[14px]">
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <a href="#" className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-Pri-Purple-400 hover:text-[#491680] transition-colors">
          Compare all Pro features <img src="/assets/arrow-right.svg" alt="Arrow Right" className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Feature cards — single col on mobile, 3-col on md+ */}
      <div className="mx-auto mt-12 grid max-w-[900px] gap-10 lg:grid-cols-3 lg:gap-8">
        {features.map(({ icon, title, desc }) => (
          <article key={title} className="flex flex-col items-center text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f2eef7] text-[#582097]">
              {icon}
            </span>
            <h3 className="mt-[16px] text-[16px] font-medium text-Neutral-50 md:text-[15px]">{title}</h3>
            <p className="mx-auto mt-[16px] max-w-[220px] text-[14px] font-inter leading-[24px] text-Neutral-400">
              {desc}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default FeaturesGrid;
