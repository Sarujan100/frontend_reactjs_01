import React from "react";



const Testimonial = () => {
  return (
    <div className="px-4 py-5 bg-white md:px-8 md:py-5 lg:px-20 lg:py-10">
      <div className="mx-auto max-w-[720px] text-center lg:mt-8">
        {/* WISE logo */}
        <img src="/assets/brand5.png" alt="WISE" className="mx-auto h-[18px] w-auto md:h-[22px]" />

        {/* Quote */}
        <p className="mx-auto mt-5 max-w-[300px] text-[20px] font-manrope leading-[1.4] tracking-tight text-Neutral-100
        md:max-w-[600px] md:text-[32px]
        lg:text-[32px]">
          I had the pleasure of experiencing the next generation of card solutions with this incredible product. It's refreshing to see such innovation in the financial industry.
        </p>

        {/* Attribution */}
        <div className="mt-12 flex flex-col items-center gap-1">
          <div className="h-15 w-15 overflow-hidden rounded-full bg-gray-200">
            <img
              src="/assets/Image.svg"
              alt="Nick Babich"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-1 text-[16px] font-medium font-inter text-Neutral-50">Nick Babich</p>
          <p className="text-[14px] font-inter font-regular text-Neutral-400">Lead Designer</p>
          <div className="flex gap-3 mt-3">
            <img src="/assets/Frame.svg" alt="star" className="" />
            <img src="/assets/Frame.svg" alt="star" className="" />
            <img src="/assets/Frame.svg" alt="star" className="" />
            <img src="/assets/Frame.svg" alt="star" className="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
