"use client";

import dynamic from "next/dynamic";

const EngineeringImpact = dynamic(() =>
  import("./EngineeringImpact").then((module) => module.EngineeringImpact),
);
const FeaturedCaseStudies = dynamic(() =>
  import("./FeaturedCaseStudies").then((module) => module.FeaturedCaseStudies),
);

interface DeferredHomepageSectionsProps {
  impactTitle: string;
  impactSubtitle: string;
  locale: string;
}

export function DeferredHomepageSections({
  impactTitle,
  impactSubtitle,
  locale,
}: DeferredHomepageSectionsProps) {
  return (
    <>
      <EngineeringImpact title={impactTitle} subtitle={impactSubtitle} />
      <FeaturedCaseStudies locale={locale} />
    </>
  );
}
