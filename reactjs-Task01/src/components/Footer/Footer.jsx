import React from "react";

const socialLinks = [
  {
    label: "GitHub",
    href: "/",
    icon: <img src="/assets/Frame-3.svg" alt="GitHub" className="w-5 h-5" />,
  },
  {
    label: "LinkedIn",
    href: "/",
    icon: <img src="/assets/Social.svg" alt="LinkedIn" className="w-5 h-5" />,
  },
  {
    label: "Discord",
    href: "/",
    icon: <img src="/assets/Social-2.svg" alt="Discord" className="w-5 h-5" />,
  },
];

const footerColumns = [
  {
    heading: "Company",
    links: ["About us", "Pricing", "Contact us", "Features"],
  },
  {
    heading: "Product",
    links: ["Figma design System", "Ios kit", "Android kit", "Wireframe"],
  },
  {
    heading: "Resources",
    links: ["Templates", "Landing pages", "Documentation", "Comp library"],
  },
  {
    heading: "Legal",
    links: ["Privacy policy", "Terms & Conditions", "Disclaimer", "Affiliate programme"],
  },
  {
    heading: "Support",
    links: ["Help centre", "Raise ticket", "Report", "Refund"],
  },
];

const Footer = () => {
  return (
    <footer className="w-full border-t border-line-100 pt-12 pb">
      <div className="mx-auto w-full max-w-[744px] px-4 md:px-8">

        {/* Brand block */}
        <div className="border-b border-line-100 pb-8 text-start flex flex-col justify-center items-start gap-2 self-stretch sm:w-auto sm:items-center sm:text-center">
          <img src="/assets/Vector.svg" alt="Mode UI" className="" />
          <p className="mx-auto mt-3 max-w-[xs] text-[16px] leading-[28px] text-Neutral-400 font-inter font-medium">
            Mode UI is a comprehensive design system that empowers designers and developers to create cohesive and visually stunning user interfaces across various platforms and devices
          </p>
        </div>

        {/* Link columns — 2-col mobile, 5-col desktop */}
        <div className="flex flex-start mt-8 grid grid-cols-1 gap-x-4 gap-y-8 text-left md:grid-cols-2 lg:grid-cols-5 lg:justify-center">
          {footerColumns.map(({ heading, links }) => (
            <div key={heading}>
              <h4 className="text-[16px] font-bold text-Neutral-100 md:text-xs">{heading}</h4>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="flex flex-start font-medium text-[16px] text-Neutral-200 hover:text-ink-700 transition-colors md:text-xs">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center gap-4">
          {/* Social icons */}
          <div className="flex items-center gap-6 text-ink-400">
            {socialLinks.map(({ label, href, icon }) => (
              <a key={label} href={href} aria-label={label} className="hover:text-ink-700 transition-colors">
                {icon}
              </a>
            ))}
          </div>
          <p className="mb-10 text-[14px] text-Neutral-400 md:text-[11px]">© 2023 Mode UI Inc. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;