import { InlineCode } from "@/once-ui/components";

const createI18nContent = (t) => {
  const person = {
    firstName: "Mostafa",
    lastName: "Esmaeili",
    get name() {
      return `${this.firstName} ${this.lastName}`;
    },
    role: t("person.role"),
    avatar: "/images/avatar.webp",
    location: "Turkiye/Istanbul",
    languages: ["Persian", "English", "Turkish", "German"],
  };

  const newsletter = {
    display: true,
    title: <>{t("newsletter.title", { firstName: person.firstName })}</>,
    description: <>{t("newsletter.description")}</>,
  };

  const social = [
    // Links are automatically displayed.
    // Import new icons in /once-ui/icons.ts
    {
      name: "GitHub",
      icon: "github",
      link: "https://github.com/mresmaeili",
    },
    {
      name: "LinkedIn",
      icon: "linkedin",
      link: "https://linkedin.com/in/lvlresmaeili",
    },
    {
      name: "X",
      icon: "x",
      link: "",
    },
    {
      name: "Email",
      icon: "email",
      link: "mailto:lvlr.esmaeili@gmail.com",
    },
  ];

  const home = {
    label: t("home.label"),
    title: t("home.title", { name: person.name, role: person.role }),
    description: t("home.description", {
      name: person.name,
      role: person.role,
    }),
    headline: <>Forward Deployed &amp; Full-Stack Software Engineer</>,
    subline: (
      <>
        Forward Deployed &amp; Full-Stack Software Engineer with 6+ years of
        experience and an M.Sc. in Computer Engineering. I turn ambiguous
        requirements into fast Next.js web platforms, scalable Node.js &amp;
        MongoDB backends, automated Telegram systems, and containerized CI/CD
        deployments using AI-native engineering workflows.
        <br />
        <br />
        <InlineCode>TypeScript</InlineCode> <InlineCode>Node.js</InlineCode>{" "}
        <InlineCode>Next.js</InlineCode> <InlineCode>Tailwind CSS</InlineCode>{" "}
        <InlineCode>MongoDB</InlineCode> <InlineCode>MySQL</InlineCode>{" "}
        <br />
        <InlineCode>Git</InlineCode> <InlineCode>Docker</InlineCode>{" "}
        <InlineCode>Headless CMS</InlineCode>{" "}
        <InlineCode>AI-Native Workflows</InlineCode>
      </>
    ),
    impact: {
      title: t("home.impact.title"),
      subtitle: t("home.impact.subtitle"),
      cards: ["card1", "card2", "card3", "card4"].map((card) => ({
        title: t(`home.impact.${card}.title`),
        description: t(`home.impact.${card}.description`),
      })),
    },
  };

  const about = {
    label: t("about.label"),
    title: t("about.label"),
    description: t("about.description", {
      name: person.name,
      role: person.role,
      location: person.location,
    }),
    tableOfContent: {
      display: true,
      subItems: true,
    },
    avatar: {
      display: true,
    },
    calendar: {
      display: true,
      link: "https://cal.com/mostafa-esmaeili/30min",
    },
    intro: {
      display: true,
      title: t("about.intro.title"),
      description: <>{t("about.intro.description")}</>,
    },
    work: {
      display: true, // set to false to hide this section
      title: t("about.work.title"),
      experiences: [
        {
          company: "Independent (Freelance)",
          timeframe: "Jul 2023 – Present",
          role: "Forward Deployed Full-Stack Engineer",
          achievements: [
            <>
              Owned the full delivery lifecycle—from requirements discovery and
              architecture planning to production deployment and post-launch
              maintenance—for international corporate and e-commerce clients.
            </>,
            <>
              Architected legacy-to-modern migrations from monolithic and static
              sites to decoupled Next.js, Tailwind CSS, and Headless CMS stacks,
              reducing average page load times by 40% while preserving client
              editorial workflows.
            </>,
            <>
              Built and deployed stateful Node.js, Telegraf, and MongoDB
              Telegram e-commerce and service automation systems featuring user
              wallets, referral workflows, and in-chat admin panels, automated
              with Docker and GitHub Actions on Oracle Cloud.
            </>,
            <>
              Evaluated complex full-stack software engineering workflows, code
              diffs, and AI agent outputs for international AI training
              platforms, establishing strict architectural quality and
              correctness rubrics.
            </>,
          ],
          images: [],
        },
        {
          company: "LARSA LLC",
          timeframe: "Jan 2020 – Jun 2023",
          role: "Web Developer",
          achievements: [
            <>
              Built modular, scalable web applications using React, Next.js, and
              Tailwind CSS connected to headless CMS platforms for dynamic,
              client-editable content.
            </>,
            <>
              Improved Core Web Vitals by 25%+ through strategic lazy loading,
              caching, and structured metadata, strengthening technical SEO and
              organic visibility.
            </>,
            <>
              Engineered custom WordPress themes (CPT/ACF), PHP/JavaScript
              extensions, and third-party API integrations, while extending and
              maintaining legacy PrestaShop, OpenCart, and Drupal platforms.
            </>,
            <>
              Collaborated in cross-functional Agile teams (Jira/GitLab),
              standardizing local environments with Docker and directing
              full-cycle site migrations and deployments via Plesk, cPanel, and
              WP Engine.
            </>,
          ],
          images: [],
        },
      ],
    },
    studies: {
      display: true, // set to false to hide this section
      title: "Studies",
      institutions: [
        {
          name: "M.Sc. Computer Engineering",
          description: (
            <>
              Beykoz University, Istanbul, Turkey, 2023 – 2026
              <br />
              Relevant Coursework: Machine Learning, Neural Networks, Speech and
              Language Processing.
            </>
          ),
        },
        {
          name: "B.Sc. Information Technology Engineering",
          description: <>Payame Noor University, Iran, 2009 – 2013</>,
        },
      ],
    },
    technical: {
      display: true, // set to false to hide this section
      title: t("about.technical.title"),
      skills: [
        {
          title: "Frontend",
          description: (
            <>
              JavaScript (ES6+), TypeScript, React, Next.js, Tailwind CSS,
              HTML5, CSS3, i18next, Figma-to-Code implementation.
            </>
          ),
          images: [],
        },
        {
          title: "Backend &amp; Automation",
          description: (
            <>
              Node.js, Express, MongoDB (Mongoose), Redis, MySQL, PHP, REST
              APIs, OAuth, JWT, Telegraf.
            </>
          ),
          images: [],
        },
        {
          title: "AI-Native Engineering &amp; Evaluation",
          description: (
            <>
              Claude Code, Cursor, GitHub Copilot, CLI Coding Agents, LLM Prompt
              &amp; Code Rubric Evaluation.
            </>
          ),
          images: [],
        },
        {
          title: "Cloud, DevOps &amp; Tooling",
          description: (
            <>
              Docker, GitHub Actions (CI/CD), Oracle Cloud (OCI), Vercel, Git,
              GitLab, Webpack, NPM, Plesk, cPanel, WP Engine.
            </>
          ),
          images: [],
        },
        {
          title: "Web Architecture &amp; Performance",
          description: (
            <>
              Headless CMS Integrations, Core Web Vitals Optimization, Technical
              SEO, Schema Markup, Google Tag Manager &amp; Analytics, WordPress
              (CPT/ACF, WooCommerce).
            </>
          ),
          images: [],
        },
      ],
    },
  };

  const blog = {
    label: t("blog.label"),
    title: t("blog.title"),
    description: t("blog.description", { name: person.name }),
    // Create new blog posts by adding a new .mdx file to app/blog/posts
    // All posts will be listed on the /blog route
  };

  const work = {
    label: t("work.label"),
    title: t("work.title"),
    description: t("work.description", { name: person.name }),
    // Create new project pages by adding a new .mdx file to app/blog/posts
    // All projects will be listed on the /home and /work routes
  };

  const gallery = {
    label: t("gallery.label"),
    title: t("gallery.title"),
    description: t("gallery.description", { name: person.name }),
    // Images from https://pexels.com
    images: [
      {
        src: "/images/gallery/img-01.jpg",
        alt: "image",
        orientation: "vertical",
      },
      {
        src: "/images/gallery/img-02.jpg",
        alt: "image",
        orientation: "horizontal",
      },
      {
        src: "/images/gallery/img-03.jpg",
        alt: "image",
        orientation: "vertical",
      },
      {
        src: "/images/gallery/img-04.jpg",
        alt: "image",
        orientation: "horizontal",
      },
      {
        src: "/images/gallery/img-05.jpg",
        alt: "image",
        orientation: "horizontal",
      },
      {
        src: "/images/gallery/img-06.jpg",
        alt: "image",
        orientation: "vertical",
      },
      {
        src: "/images/gallery/img-07.jpg",
        alt: "image",
        orientation: "horizontal",
      },
      {
        src: "/images/gallery/img-08.jpg",
        alt: "image",
        orientation: "vertical",
      },
      {
        src: "/images/gallery/img-09.jpg",
        alt: "image",
        orientation: "horizontal",
      },
      {
        src: "/images/gallery/img-10.jpg",
        alt: "image",
        orientation: "horizontal",
      },
      {
        src: "/images/gallery/img-11.jpg",
        alt: "image",
        orientation: "vertical",
      },
      {
        src: "/images/gallery/img-12.jpg",
        alt: "image",
        orientation: "horizontal",
      },
      {
        src: "/images/gallery/img-13.jpg",
        alt: "image",
        orientation: "horizontal",
      },
      {
        src: "/images/gallery/img-14.jpg",
        alt: "image",
        orientation: "horizontal",
      },
    ],
  };
  return {
    person,
    social,
    newsletter,
    home,
    about,
    blog,
    work,
    gallery,
  };
};

export { createI18nContent };
