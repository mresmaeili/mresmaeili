import { Avatar } from "@/once-ui/components/Avatar";
import { Button } from "@/once-ui/components/Button";
import { RevealFx } from "@/once-ui/components/RevealFx";
import inlineCodeStyles from "@/once-ui/components/InlineCode.module.scss";
import { baseURL, renderContent } from "@/app/resources";
import { DeferredHomepageSections } from "@/components/DeferredHomepageSections";
import { getLocalePathname } from "@/i18n/routing";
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
  const { home, about, person } = renderContent(t);
  return (
    <div
      className={`flex flex-column ${styles.homePage}`}
      style={{
        width: "100%",
        maxWidth: "var(--responsive-width-m)",
        alignItems: "center",
      }}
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
      <section
        id="hero"
        className={`flex flex-column py-l g-m ${styles.heroSection}`}
        style={{ width: "100%" }}
      >
        <div
          className="flex flex-column g-m"
          style={{ width: "100%", maxWidth: "var(--responsive-width-s)" }}
        >
          <h1
            className="font-display-strong-l neutral-on-background-strong"
            style={{ textWrap: "balance" }}
          >
            {home.headline}
          </h1>
          <span
            className="font-body-default-l neutral-on-background-weak"
            style={{ textWrap: "balance" }}
          >
            {home.subline}
          </span>
          <div className={styles.techStack}>
            {home.techStack.slice(0, -1).map((technology) => (
              <span
                key={technology}
                className={`${inlineCodeStyles.inlineCode} ${styles.techStackPill}`}
              >
                {technology}
              </span>
            ))}
            <span className={styles.techStackFinalRow}>
              <span
                className={`${inlineCodeStyles.inlineCode} ${styles.techStackPill}`}
              >
                {home.techStack[home.techStack.length - 1]}
              </span>
            </span>
          </div>
          <RevealFx translateY="12" delay={0.4}>
            <Button
              data-border="rounded"
              href={getLocalePathname(locale, "/about")}
              prefetch={false}
              variant="tertiary"
              suffixIcon="chevronRight"
              size="m"
            >
              <div className="flex g-8" style={{ alignItems: "center" }}>
                {about.avatar.display && (
                  <Avatar
                    style={{ marginLeft: "-0.75rem", marginRight: "0.25rem" }}
                    src={person.avatar}
                    size="m"
                  />
                )}
                {t("about.title")}
              </div>
            </Button>
          </RevealFx>
        </div>
      </section>
      <DeferredHomepageSections
        impactTitle={home.impact.title}
        impactSubtitle={home.impact.subtitle}
        locale={locale}
      />
    </div>
  );
}
