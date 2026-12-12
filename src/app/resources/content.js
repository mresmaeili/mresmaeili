import { InlineCode } from "@/once-ui/components";

const person = {
  firstName: "Mostafa",
  lastName: "Esmaeili",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Forward Deployed & Full-Stack Software Engineer",
  avatar: "/images/avatar.webp",
  location: "Europe/Istanbul", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["Persian", "English", "Turkish", "German"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>
      I occasionally write about design, technology, and share thoughts on the
      intersection of creativity and engineering.
    </>
  ),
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
  label: "Home",
  title: `${person.name} — ${person.role}`,
  description: `${person.name} — ${person.role}. I build performant web platforms, scalable backend systems, and automated cloud deployments.`,
  headline: <>Forward Deployed &amp; Full-Stack Software Engineer</>,
  subline: (
    <>
      Forward Deployed &amp; Full-Stack Software Engineer with 6+ years of experience and an M.Sc. in Computer Engineering. I turn ambiguous requirements into fast Next.js web platforms, scalable Node.js &amp; MongoDB backends, automated Telegram systems, and containerized CI/CD deployments using AI-native engineering workflows.
      <br />
      <br />
      <InlineCode>TypeScript</InlineCode>{" "}
      <InlineCode>Node.js</InlineCode>{" "}
      <InlineCode>Next.js</InlineCode>{" "}
      <InlineCode>Tailwind CSS</InlineCode>{" "}
      <InlineCode>MongoDB</InlineCode>{" "}
      <InlineCode>MySQL</InlineCode>{" "}
      <br />
      <InlineCode>Git</InlineCode>{" "}
      <InlineCode>Docker</InlineCode>{" "}
      <InlineCode>Headless CMS</InlineCode>{" "}
      <InlineCode>AI-Native Workflows</InlineCode>
    </>
  ),
  impact: {
    title: "Engineering Impact",
    subtitle: "I measure architecture by how it performs under real production workloads.",
    cards: [
      {
        title: "40% Faster Page Loads",
        description:
          "I migrate monolithic legacy systems to decoupled Next.js and Headless CMS architectures, cutting average page load times by 40% while keeping content management effortless.",
      },
      {
        title: "25%+ Core Web Vitals",
        description:
          "I engineer custom frontends with strategic caching, lazy loading, and structured schema markup, improving Core Web Vitals by over 25% for stronger organic performance.",
      },
      {
        title: "End-to-End Automation",
        description:
          "I eliminate manual bottlenecks by building stateful Node.js and Telegraf Telegram bots with MongoDB and integrated admin dashboards for automated onboarding, wallets, and workflows.",
      },
      {
        title: "Automated Cloud CI/CD",
        description:
          "I standardize environments with Docker and automate GitHub Actions pipelines across Oracle Cloud, Vercel, and WP Engine for stable, repeatable production releases.",
      },
    ],
  },
};

const about = {
  label: "About",
  title: "About me",
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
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
    title: "Introduction",
    description: (
      <>
        Forward Deployed &amp; Full-Stack Software Engineer with 6+ years of experience and an M.Sc. in Computer Engineering, partnering directly with teams and clients to turn ambiguous business needs into fast, production-ready web platforms and automated systems. Specialized in Next.js, Node.js, MongoDB, Headless CMS architectures, and containerized CI/CD deployments, combining AI-native engineering workflows (Claude Code, Cursor, GitHub Copilot) with rigorous code review and hands-on AI software engineering evaluation.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Independent (Freelance)",
        timeframe: "Jul 2023 – Present",
        role: "Forward Deployed Full-Stack Engineer",
        achievements: [
          <>
            Owned the full delivery lifecycle—from requirements discovery and architecture planning to production deployment and post-launch maintenance—for international corporate and e-commerce clients.
          </>,
          <>
            Architected legacy-to-modern migrations from monolithic and static sites to decoupled Next.js, Tailwind CSS, and Headless CMS stacks, reducing average page load times by 40% while preserving client editorial workflows.
          </>,
          <>
            Built and deployed stateful Node.js, Telegraf, and MongoDB Telegram e-commerce and service automation systems featuring user wallets, referral workflows, and in-chat admin panels, automated with Docker and GitHub Actions on Oracle Cloud.
          </>,
          <>
            Evaluated complex full-stack software engineering workflows, code diffs, and AI agent outputs for international AI training platforms, establishing strict architectural quality and correctness rubrics.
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
            Built modular, scalable web applications using React, Next.js, and Tailwind CSS connected to headless CMS platforms for dynamic, client-editable content.
          </>,
          <>
            Improved Core Web Vitals by 25%+ through strategic lazy loading, caching, and structured metadata, strengthening technical SEO and organic visibility.
          </>,
          <>
            Engineered custom WordPress themes (CPT/ACF), PHP/JavaScript extensions, and third-party API integrations, while extending and maintaining legacy PrestaShop, OpenCart, and Drupal platforms.
          </>,
          <>
            Collaborated in cross-functional Agile teams (Jira/GitLab), standardizing local environments with Docker and directing full-cycle site migrations and deployments via Plesk, cPanel, and WP Engine.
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
        description: <>Beykoz University, Istanbul, Turkey, 2023 – 2026<br />Relevant Coursework: Machine Learning, Neural Networks, Speech and Language Processing.</>,
      },
      {
        name: "B.Sc. Information Technology Engineering",
        description: <>Payame Noor University, Iran, 2009 – 2013</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Frontend",
        description: <>JavaScript (ES6+), TypeScript, React, Next.js, Tailwind CSS, HTML5, CSS3, i18next, Figma-to-Code implementation.</>,
        images: [],
      },
      {
        title: "Backend &amp; Automation",
        description: <>Node.js, Express, MongoDB (Mongoose), Redis, MySQL, PHP, REST APIs, OAuth, JWT, Telegraf.</>,
        images: [],
      },
      {
        title: "AI-Native Engineering &amp; Evaluation",
        description: <>Claude Code, Cursor, GitHub Copilot, CLI Coding Agents, LLM Prompt &amp; Code Rubric Evaluation.</>,
        images: [],
      },
      {
        title: "Cloud, DevOps &amp; Tooling",
        description: <>Docker, GitHub Actions (CI/CD), Oracle Cloud (OCI), Vercel, Git, GitLab, Webpack, NPM, Plesk, cPanel, WP Engine.</>,
        images: [],
      },
      {
        title: "Web Architecture &amp; Performance",
        description: <>Headless CMS Integrations, Core Web Vitals Optimization, Technical SEO, Schema Markup, Google Tag Manager &amp; Analytics, WordPress (CPT/ACF, WooCommerce).</>,
        images: [],
      },
    ],
  },
};

const blog = {
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work = {
  label: "Work",
  title: "My projects",
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery = {
  label: "Gallery",
  title: "My photo gallery",
  description: `A photo collection by ${person.name}`,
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

export { person, social, newsletter, home, about, blog, work, gallery };
