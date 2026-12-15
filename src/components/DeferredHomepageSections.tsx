import dynamic from "next/dynamic";
import { EngineeringImpact } from "./EngineeringImpact";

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
