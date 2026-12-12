import React from "react";

import {
  Heading,
  Flex,
  Text,
  Button,
  Avatar,
  RevealFx,
  InlineCode,
} from "@/once-ui/components";
import { baseURL, routes, renderContent } from "@/app/resources";
import { Mailchimp } from "@/components";
import { Posts } from "@/components/blog/Posts";
import { FeaturedCaseStudies } from "@/components/FeaturedCaseStudies";
import { EngineeringImpact } from "@/components/EngineeringImpact";
import { getTranslations, setRequestLocale } from "next-intl/server";

import styles from "./page.module.scss";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations();
  const { home } = renderContent(t);
  const title = home.title;
  const description = home.description;
  const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://${baseURL}/${locale}`,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const { home, about, person, newsletter } = renderContent(t);
  return (
    <Flex
      maxWidth="m"
      fillWidth
      direction="column"
      alignItems="center"
      className={styles.homePage}
    >
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: home.title,
            description: home.description,
            url: `https://${baseURL}`,
            image: `${baseURL}/og?title=${encodeURIComponent(home.title)}`,
            publisher: {
              "@type": "Person",
              name: person.name,
              image: {
                "@type": "ImageObject",
                url: `${baseURL}${person.avatar}`,
              },
            },
          }),
        }}
      />
      <Flex
        as="section"
        id="hero"
        fillWidth
        direction="column"
        paddingY="l"
        gap="m"
        className={styles.heroSection}
      >
        <Flex direction="column" fillWidth maxWidth="s" gap="m">
          <RevealFx translateY="4">
            <Heading wrap="balance" variant="display-strong-l">
              {home.headline}
            </Heading>
          </RevealFx>
          <RevealFx translateY="8" delay={0.2}>
            <Text
              wrap="balance"
              onBackground="neutral-weak"
              variant="body-default-l"
            >
              {home.subline}
            </Text>
          </RevealFx>
          <div className={styles.techStack}>
            {home.techStack.slice(0, -1).map((technology) => (
              <InlineCode
                key={technology}
                className={styles.techStackPill}
              >
                {technology}
              </InlineCode>
            ))}
            <span className={styles.techStackFinalRow}>
              <InlineCode className={styles.techStackPill}>
                {home.techStack[home.techStack.length - 1]}
              </InlineCode>
            </span>
          </div>
          <RevealFx translateY="12" delay={0.4}>
            <Button
              data-border="rounded"
              href={`/${locale}/about`}
              variant="tertiary"
              suffixIcon="chevronRight"
              size="m"
            >
              <Flex gap="8" alignItems="center">
                {about.avatar.display && (
                  <Avatar
                    style={{ marginLeft: "-0.75rem", marginRight: "0.25rem" }}
                    src={person.avatar}
                    size="m"
                  />
                )}
                {t("about.title")}
              </Flex>
            </Button>
          </RevealFx>
        </Flex>
      </Flex>
      <EngineeringImpact
        title={home.impact.title}
        subtitle={home.impact.subtitle}
      />
      <FeaturedCaseStudies locale={locale} />
      {/* {routes["/blog"] && (
        <Flex fillWidth paddingX="20">
          <Posts range={[1, 2]} columns="2" locale={locale} />
        </Flex>
      )} */}
      {/* { newsletter.display &&
				<Mailchimp newsletter={newsletter} />
			} */}
    </Flex>
  );
}
