"use client";

import Image from "next/image";
import Link from "next/link";
import {
  type KeyboardEvent,
  type ReactNode,
  useRef,
  useState,
} from "react";

import styles from "./FeaturedCaseStudies.module.scss";

type TabIndex = 0 | 1 | 2;
type AccentColor = "emerald" | "cyan" | "amber";
type MetricVariant = "emerald" | "cyan" | "slate";

interface Metric {
  value: string;
  label: string;
  variant: MetricVariant;
}

interface CaseStudy {
  tabLabel: string;
  accentColor: AccentColor;
  eyebrow: string;
  title: string;
  metrics: Metric[];
  description: string;
  tags: string[];
  link: string;
  renderVisual: () => ReactNode;
}

const caseStudies: CaseStudy[] = [
  {
    tabLabel: "M.Sc. Project",
    accentColor: "emerald",
    eyebrow: "MERN STACK • M.SC. COMPUTER ENGINEERING",
    title: "Scalable Social Media Platform",
    metrics: [
      { value: "-71%", label: "Read latency", variant: "emerald" },
      { value: "10x", label: "Throughput", variant: "cyan" },
      { value: "Worker Threads", label: "Multi-core", variant: "slate" },
    ],
    description:
      "Worker Threads, Redis caching, and MongoDB improve latency under mixed workloads.",
    tags: ["Node.js", "Express", "MongoDB", "Redis", "Worker Threads"],
    link: "scalable-social-media-platform",
    renderVisual: () => (
      <Image
        src="/images/projects/scalable-social-media-platform/mern-scalable-architecture.webp"
        alt="System architecture showing a load balancer, Node.js workers, Redis, MongoDB, and latency comparison"
        fill
        sizes="(min-width: 1024px) 55vw, 100vw"
        className={styles.visualImage}
        priority
      />
    ),
  },
  {
    tabLabel: "Next.js Web App",
    accentColor: "cyan",
    eyebrow: "NEXT.JS • HEADLESS CMS • I18NEXT",
    title: "Khalifa International Award Web App",
    metrics: [
      { value: "-40%", label: "Page load", variant: "cyan" },
      { value: "2", label: "Award platforms", variant: "slate" },
      { value: "i18n", label: "Localized", variant: "slate" },
    ],
    description:
      "Decoupled Next.js and Headless CMS platforms deliver fast multilingual experiences for two award websites.",
    tags: ["Next.js", "Headless CMS", "Tailwind CSS", "i18next"],
    link: "multi-language-nextjs-14-web-app-khalifa-international-award",
    renderVisual: () => (
      <Image
        src="/images/projects/multi-language-nextjs-14-web-app-khalifa-international-award/khalifa-international-award-multilingual-nextjs-01.jpg"
        alt="Multilingual Khalifa International Award website in English and Arabic"
        fill
        sizes="(min-width: 1024px) 55vw, 100vw"
        className={styles.visualImage}
      />
    ),
  },
  {
    tabLabel: "Telegram Automation",
    accentColor: "amber",
    eyebrow: "NODE.JS • TELEGRAM • ORACLE CLOUD",
    title: "Telegram Automation Suite",
    metrics: [
      { value: "100%", label: "Automated onboarding", variant: "slate" },
      { value: "4", label: "Workflow modules", variant: "slate" },
      { value: "CI/CD", label: "Cloud releases", variant: "slate" },
    ],
    description:
      "A stateful Telegram platform automates onboarding, wallets, referrals, and admin workflows.",
    tags: ["Node.js", "Telegraf", "MongoDB", "Docker", "GitHub Actions"],
    link: "telegram-ecommerce-service-automation-suite",
    renderVisual: () => (
      <Image
        src="/images/projects/telegram-ecommerce-service-automation-suite/telegram-automation-suite.webp"
        alt="Telegram automation ecosystem with a mobile bot interface, service terminal, and cloud pipeline"
        fill
        sizes="(min-width: 1024px) 55vw, 100vw"
        className={styles.visualImage}
      />
    ),
  },
];

const tabIndexes: TabIndex[] = [0, 1, 2];

export function FeaturedCaseStudies({ locale }: { locale: string }) {
  const [activeTab, setActiveTab] = useState<0 | 1 | 2>(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeCaseStudy = caseStudies[activeTab];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: TabIndex,
  ) => {
    let nextIndex: TabIndex | undefined;

    if (event.key === "ArrowRight") {
      nextIndex = tabIndexes[(index + 1) % tabIndexes.length];
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        tabIndexes[(index + tabIndexes.length - 1) % tabIndexes.length];
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = 2;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      setActiveTab(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section className={styles.section} aria-labelledby="featured-case-studies">
      <header className={styles.header}>
        <h2 id="featured-case-studies" className={styles.heading}>
          Featured Case Studies
        </h2>
        <Link className={styles.viewAll} href={`/${locale}/work`}>
          View all projects <span aria-hidden="true">→</span>
        </Link>
      </header>

      <div
        className={styles.tabList}
        role="tablist"
        aria-label="Featured case studies"
      >
        {tabIndexes.map((tabIndex) => {
          const caseStudy = caseStudies[tabIndex];
          const isActive = activeTab === tabIndex;
          const tabColorClass = styles[`tab${caseStudy.accentColor}`];

          return (
            <button
              key={caseStudy.link}
              ref={(element) => {
                tabRefs.current[tabIndex] = element;
              }}
              type="button"
              id={`case-study-tab-${tabIndex}`}
              className={`${styles.tab} ${
                isActive
                  ? `${styles.tabActive} ${tabColorClass}`
                  : styles.tabInactive
              }`}
              role="tab"
              aria-selected={isActive}
              aria-controls="case-study-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tabIndex)}
              onKeyDown={(event) => handleTabKeyDown(event, tabIndex)}
            >
              <span className={styles.tabMain}>
                <span className={styles.tabIndicator} aria-hidden="true" />
                <span className={styles.tabLabel}>{caseStudy.tabLabel}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="case-study-panel"
        className={styles.panel}
        role="tabpanel"
        aria-labelledby={`case-study-tab-${activeTab}`}
        tabIndex={0}
      >
        <div
          className={`${styles.details} ${styles.contentEnter}`}
          key={activeTab}
        >
          <div>
            <p className={styles.eyebrow}>{activeCaseStudy.eyebrow}</p>
            <h3 className={styles.title}>{activeCaseStudy.title}</h3>
            <div className={styles.metrics}>
              {activeCaseStudy.metrics.map((metric) => (
                <div
                  className={`${styles.metric} ${
                    styles[`metric${metric.variant}`]
                  }`}
                  key={`${metric.value}-${metric.label}`}
                >
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className={styles.metricLabel}>{metric.label}</span>
                </div>
              ))}
            </div>
            <p className={styles.description}>
              {activeCaseStudy.description}
            </p>
            <ul className={styles.tags} aria-label="Technologies used">
              {activeCaseStudy.tags.map((tag) => (
                <li className={styles.tag} key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <Link
            className={styles.readCaseStudy}
            href={`/${locale}/work/${activeCaseStudy.link}`}
          >
            Read Case Study <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={styles.visualFrame}>
          <div
            className={`${styles.visualContent} ${styles.contentEnter}`}
            key={activeTab}
          >
            {activeCaseStudy.renderVisual()}
          </div>
        </div>
      </div>
    </section>
  );
}
