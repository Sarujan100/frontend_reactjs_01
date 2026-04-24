import React from "react";

const stats = [
  { value: "2 Million", label: "Customers" },
  { value: "1K", label: "Downloads" },
  { value: "$73 Million", label: "Transaction" },
  { value: "2.0", label: "Latest Version" },
];

const Statistics = () => {
  return (
    <div className="mt-5 lg:mt-10 px-4 py-5 bg-white md:px-8 md:py-5 lg:px-20 lg:py-10">
      <div className="grid grid-cols-1 gap-y-8 text-center items-center justify-center lg:grid-cols-4 lg:gap-x-8">
        {stats.map(({ value, label }) => (
          <article key={label}>
            <p className="text-[40px] leading-[48px] font-manrope text-Pri-Purple-400 md:text-[40px] leading-[56px]">{value}</p>
            <p className="mt-1.5 text-[16px] font-medium font-inter text-Neutral-50">{label}</p>
            <p className="mx-auto mt-[8px] max-w-[220px] text-[16px] leading-[28px] text-Neutral-400 lg:max-w-[270px]">
              consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Statistics;
