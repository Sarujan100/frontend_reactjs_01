import React from "react";



const CallToAction = () => {
  return (
    <div className="px-4 py-5 bg-white md:px-8 md:py-5 lg:px-20 lg:py-10">
      <div className="mx-auto max-w-[1728px] text-center">
        <h2 className="mx-auto max-w-[280px] text-[32px] leading-[40px] tracking-tight text-Neutral-50 font-manrope
        md:max-w-[500px] md:text-[40px]
        lg:max-w-[600px] lg:text-[40px]">
          Unlock Limitless Possibilities with Our New Card Solutions
        </h2>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
          <button className="w-full xs:max-w-[343px] md:max-w-[210px] flex text-center justify-center items-center gap-2 rounded-[8px] bg-Pri-Purple-400 px-5 py-2.5 text-[16px] font-medium font-inter text-white">
            Unlock your card <img src="/assets/credit-card.svg" alt="Card" className="" />
          </button>
          <button className="w-full xs:max-w-[343px] md:max-w-[210px] flex text-center justify-center items-center gap-2 rounded-[8px] bg-Neutral-1200 px-5 py-2.5 text-[16px] font-medium font-inter text-Neutral-400">
            Customer support <img src="/assets/headphones.svg" alt="Support" className="" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
