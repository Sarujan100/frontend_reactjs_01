import React from "react";

const Brands = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-2 self-stretch px-4 py-16 bg-white md:px-8 md:py-5 lg:px-20 lg:py-10">
      {/* 4-col on mobile, 8-col on md+ */}
      <div className="mx-auto grid grid-cols-4 gap-x-2 gap-y-6 items-center justify-items-center max-w-[900px] lg:grid-cols-8 lg:gap-x-6">

        {/* Nuxt */}
        <div className=" items-center justify-items-center">
          <img src="/assets/brand_nuxt.svg" alt="Nuxt" className="h-[16px] w-auto md:h-[24px]" />
        </div>

        {/* miro */}
        <div className=" items-center justify-items-center">
          <img src="/assets/brand_miro.svg" alt="miro" className="h-[16px] w-auto md:h-[24px]" />
        </div>

        {/* LottieFiles */}
        <div className=" items-center justify-items-center">
          <img src="/assets/brand_lottie.png" alt="LottieFiles" className="h-[16px] w-auto md:h-[24px]" />
        </div>

        {/* WISE */}
        <div className=" items-center justify-items-center">
          <img src="/assets/brand5.png" alt="WISE" className="h-[16px] w-auto md:h-[24px]" />
        </div>

        {/* dribbble */}
        <div className=" items-center justify-items-center">
          <img src="/assets/brand4.png" alt="dribbble" className="h-[16px] w-auto md:h-[24px]" />
        </div>

        {/* KINSTA */}
        <div className=" items-center justify-items-center">
          <img src="/assets/brand3.png" alt="KINSTA" className="h-[16px] w-auto md:h-[23px]" />
        </div>

        {/* AngelList */}
        <div className=" items-center justify-items-center">
          <img src="/assets/brand2.png" alt="AngelList" className="h-[16px] w-auto md:h-[24px]" />
        </div>

        {/* Behance */}
        <div className=" items-center justify-items-center">
          <img src="/assets/brand1.png" alt="Behance" className="h-[16px] w-auto md:h-[24px]" />
        </div>
      </div>
    </div>
  );
};

export default Brands;
