import React from "react";
import Hero from "./Hero";
import Brands from "./Brands";
import FeaturesGrid from "./FeaturesGrid";
import DashboardPreview from "./DashboardPreview";
import Statistics from "./Statistics";
import Testimonial from "./Testimonial";
import CallToAction from "./CallToAction";

const LandingPage = () => {
  return (
    <div className="">
      {/* Hero is full-width — handles its own internal padding */}
      <Hero />

      {/* Content sections — centered with consistent max-width */}
      <div className="">
        <Brands />
        <FeaturesGrid />
        <DashboardPreview />
        <Statistics />
        <Testimonial />
        <CallToAction />
      </div>
    </div>
  );
};

export default LandingPage;