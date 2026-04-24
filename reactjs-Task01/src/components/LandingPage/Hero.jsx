import React from "react";


const Hero = () => {
  return (
    <section className="mt-10 md:mt-20 self-stretch w-full bg-white font-inter">

      <div className="flex flex-col justify-center items-center gap-8 sm:px-8 sm:gap-2 lg:max-w-[1280px] lg:mx-auto">
        {/* Main Container - Exact Width & Height from your Figma */}
        <div
          className="absolute left-0 right-0 mx-auto w-auto h-[200px] sm:w-[521px] sm:h-[394px] lg:w-[757px] lg:h-[460px]"
          style={{
            /* Drawing the lines using the exact color #F4EFF6 */
            backgroundImage: `
            linear-gradient(to right, #F4EFF6 1px, transparent 1px),
            linear-gradient(to bottom, #F4EFF6 1px, transparent 1px)
          `,
            /* EXACT spacing to perfectly create 39 vertical and 28 horizontal lines */
            backgroundSize: '19.92px 17.03px',

            maskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)'
          }}
        ></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center md:px-8 w-full max-w-[900px]">

          {/* Label */}
          <span className="mb-[16px] inline-flex items-center justify-center text-[11px] font-medium tracking-wide  text-Pri-Purple-400 md:text-[12px]">
            Seamless experience
          </span>

          {/* Main heading */}
          <h1 className="mx-auto w-full text-center font-medium font-manrope tracking-tight text-neutral-900 max-w-[340px] text-[40px] leading-[48px] md:max-w-[600px] md:text-[62px] md:leading-[70px]">
            Unleashing the Next Generation of Card Solutions
          </h1>

          {/* Description */}
          <p className="mx-auto mt-5 w-full max-w-[343px] text-center font-inter text-[18px] font-normal leading-[28px] text-neutral-400 sm:max-w-[576px] lg:max-w-[648px]">
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
            et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
          </p>

          {/* CTA Button */}
          <div className="pt-[32px] flex flex-col items-center gap-4 w-full max-w-[343px] sm:max-w-[640px] lg:max-w-[832px] lg:flex-row lg:justify-center lg:gap-2">
            <button className="flex items-center justify-center gap-2 rounded-[8px] bg-Pri-Purple-400 px-4 py-2.5 text-[16px] font-medium text-white hover:bg-[#491680] shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#582097] focus:ring-offset-2 w-full sm:w-auto md:px-6 md:py-3">
              Unlock your Card
              <img src="/assets/arrow-right 2.svg" alt="Arrow Right" className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Fine print */}
          <p className="pt-[16px] text-[14px] leading-[20px] font-medium font-inter text-Neutral-400">
            *No credit card required
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
