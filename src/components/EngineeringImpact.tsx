"use client";

import { useState } from "react";

import { Heading, Text, Flex } from "@/once-ui/components";

import styles from "./EngineeringImpact.module.scss";

type ImpactNodeId = "loads" | "vitals" | "automation" | "releases";
type HoveredImpact = ImpactNodeId | "hub" | null;
type Point = [number, number];

interface ImpactNodeContent {
  id: ImpactNodeId;
  title: string;
  description: string;
  color: string;
  center: Point;
}

interface ImpactNode extends ImpactNodeContent {
  primaryPath: string;
  secondaryPath: string;
  primaryTerminal: Point;
  secondaryTerminal: Point;
}

const stageCenter: Point = [230, 220];
const chipHalfSize = 52;
const chipCornerRadius = 14;
const chipPinLength = 5;
const outermostPinOffset = 30;
const secondaryOrthogonalLength = 14;
const ringDiameter = 152;
const ringViewBoxSize = 180;
const ringBezelRadius = 92;
const ringBezelStrokeWidth = 1.5;
const traceEndRadius =
  (ringBezelRadius + ringBezelStrokeWidth / 2) *
    (ringDiameter / ringViewBoxSize) +
  1;

function formatPoint([x, y]: Point) {
  return `${Number(x.toFixed(6))} ${Number(y.toFixed(6))}`;
}

function intersectRayWithCircle(
  origin: Point,
  direction: Point,
  circleCenter: Point,
  radius: number,
): Point {
  const offsetX = origin[0] - circleCenter[0];
  const offsetY = origin[1] - circleCenter[1];
  const projection = offsetX * direction[0] + offsetY * direction[1];
  const offsetLengthSquared = offsetX ** 2 + offsetY ** 2;
  const discriminant =
    projection ** 2 - (offsetLengthSquared - radius ** 2);

  if (discriminant < 0) {
    throw new Error("Impact trace ray does not intersect its target circle.");
  }

  const distance = -projection - Math.sqrt(discriminant);
  if (distance < 0) {
    throw new Error("Impact trace target circle is behind its ray origin.");
  }

  return [
    origin[0] + direction[0] * distance,
    origin[1] + direction[1] * distance,
  ];
}

function getTraceGeometry(ringCenter: Point) {
  const deltaX = stageCenter[0] - ringCenter[0];
  const deltaY = stageCenter[1] - ringCenter[1];
  const horizontalSign = Math.sign(deltaX);
  const verticalSign = Math.sign(deltaY);
  const centerDistance = Math.hypot(deltaX, deltaY);
  const radialDirection: Point = [
    deltaX / centerDistance,
    deltaY / centerDistance,
  ];
  const cornerCenter: Point = [
    stageCenter[0] -
      horizontalSign * (chipHalfSize - chipCornerRadius),
    stageCenter[1] - verticalSign * (chipHalfSize - chipCornerRadius),
  ];
  const primaryStart = intersectRayWithCircle(
    ringCenter,
    radialDirection,
    cornerCenter,
    chipCornerRadius,
  );
  const primaryTerminal: Point = [
    ringCenter[0] + radialDirection[0] * traceEndRadius,
    ringCenter[1] + radialDirection[1] * traceEndRadius,
  ];
  const pinTip: Point = [
    stageCenter[0] - horizontalSign * outermostPinOffset,
    stageCenter[1] - verticalSign * (chipHalfSize + chipPinLength),
  ];
  const elbow: Point = [
    pinTip[0],
    pinTip[1] - verticalSign * secondaryOrthogonalLength,
  ];
  const diagonalDirection: Point = [
    -horizontalSign / Math.SQRT2,
    -verticalSign / Math.SQRT2,
  ];
  const secondaryTerminal = intersectRayWithCircle(
    elbow,
    diagonalDirection,
    ringCenter,
    traceEndRadius,
  );

  return {
    primaryPath: `M ${formatPoint(primaryStart)} L ${formatPoint(primaryTerminal)}`,
    secondaryPath: `M ${formatPoint(pinTip)} L ${formatPoint(elbow)} L ${formatPoint(secondaryTerminal)}`,
    primaryTerminal,
    secondaryTerminal,
  };
}

const impactNodeContent: ImpactNodeContent[] = [
  {
    id: "loads",
    title: "Faster Page Loads",
    description:
      "Migrated legacy systems to Next.js & Headless CMS, cutting average page load times by 40%.",
    color: "#10b981",
    center: [100, 100],
  },
  {
    id: "vitals",
    title: "Core Web Vitals",
    description:
      "Optimized frontends with strategic caching and lazy loading, improving Core Web Vitals by over 25%.",
    color: "#06b6d4",
    center: [360, 100],
  },
  {
    id: "automation",
    title: "End-to-End Automation",
    description:
      "Built stateful Node.js and Telegram bots with automated user wallets, onboarding, and workflows.",
    color: "#8b5cf6",
    center: [100, 340],
  },
  {
    id: "releases",
    title: "Automated Cloud Releases",
    description:
      "Standardized Docker environments and GitHub Actions pipelines across Oracle Cloud and Vercel.",
    color: "#f59e0b",
    center: [360, 340],
  },
];

const impactNodes: ImpactNode[] = impactNodeContent.map((node) => ({
  ...node,
  ...getTraceGeometry(node.center),
}));

interface EngineeringImpactProps {
  title: string;
  subtitle: string;
}

export function EngineeringImpact({
  title,
  subtitle,
}: EngineeringImpactProps) {
  const [hoveredNode, setHoveredNode] = useState<HoveredImpact>(null);

  const isHighlighted = (id: ImpactNodeId) =>
    hoveredNode === "hub" || hoveredNode === id;
  const traceHighlightClass = (id: ImpactNodeId) =>
    hoveredNode === id
      ? styles.traceActive
      : hoveredNode === "hub"
        ? styles.traceHubActive
        : "";

  return (
    <Flex
      as="section"
      id="impact"
      fillWidth
      direction="column"
      gap="m"
      className={styles.section}
    >
      <Flex
        direction="column"
        gap="s"
        className={styles.sectionIntro}
      >
        <Heading as="h2" variant="display-strong-s">
          {title}
        </Heading>
        <Text
          wrap="balance"
          onBackground="neutral-weak"
          variant="body-default-l"
        >
          {subtitle}
        </Text>
      </Flex>

      <div className={styles.desktopLayout}>
        <div className={`${styles.textColumn} ${styles.textColumnLeft}`}>
          {[impactNodes[0], impactNodes[2]].map((node) => (
            <div className={styles.copySlot} key={node.id}>
              <ImpactCopy
                node={node}
                align="right"
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
              />
            </div>
          ))}
        </div>

        <div className={styles.centerStage}>
          <svg
            className={styles.circuitLayer}
            viewBox="0 0 460 440"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="impactChipPackage"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#42464d" />
                <stop offset="54%" stopColor="#22252a" />
                <stop offset="100%" stopColor="#111316" />
              </linearGradient>
              <linearGradient
                id="impactChipEdge"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="#fff"
                  stopOpacity={hoveredNode === "hub" ? ".45" : ".32"}
                />
                <stop
                  offset="100%"
                  stopColor="#fff"
                  stopOpacity={hoveredNode === "hub" ? ".16" : ".1"}
                />
              </linearGradient>
              <linearGradient
                id="impactBezelFrame"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#42464d" />
                <stop offset="52%" stopColor="#24272d" />
                <stop offset="100%" stopColor="#101215" />
              </linearGradient>
              <linearGradient
                id="impactBezelEdge"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fff" stopOpacity=".16" />
                <stop offset="48%" stopColor="#fff" stopOpacity=".035" />
                <stop offset="52%" stopColor="#000" stopOpacity=".4" />
                <stop offset="100%" stopColor="#000" stopOpacity=".65" />
              </linearGradient>
              <linearGradient
                id="impactDieFill"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#27272a" />
                <stop offset="54%" stopColor="#16181c" />
                <stop offset="100%" stopColor="#0d0f12" />
              </linearGradient>
              <linearGradient
                id="impactHubSheen"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#fff" stopOpacity="0" />
                <stop offset="50%" stopColor="#fff" stopOpacity=".3" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="impactPinGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#717983" />
                <stop offset="55%" stopColor="#353b44" />
                <stop offset="100%" stopColor="#1c2026" />
              </linearGradient>
              <pattern
                id="impactChipTexture"
                width="8"
                height="6"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 0 1 H 8 M 2 4 H 6"
                  stroke="#fff"
                  strokeOpacity="1"
                  strokeWidth=".4"
                />
              </pattern>
              <clipPath id="impactDieClip">
                <polygon points="194,177 266,177 273,184 273,256 266,263 194,263 187,256 187,184" />
              </clipPath>
              <filter
                id="impactHubGlow"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur
                  in="SourceAlpha"
                  stdDeviation="2.5"
                  result="blur"
                />
                <feOffset in="blur" dx="0" dy="2" result="offsetBlur" />
                <feFlood
                  floodColor="#000"
                  floodOpacity=".72"
                  result="shadowColor"
                />
                <feComposite
                  in="shadowColor"
                  in2="offsetBlur"
                  operator="in"
                  result="shadow"
                />
                <feMerge>
                  <feMergeNode in="shadow" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {impactNodes.map((node) => (
              <g key={node.id} style={{ color: node.color }}>
                <path
                  d={node.primaryPath}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`${styles.primaryTrace} ${traceHighlightClass(node.id)}`}
                />
                <path
                  d={node.secondaryPath}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`${styles.pcbTrace} ${traceHighlightClass(node.id)}`}
                />
                <circle
                  cx={node.primaryTerminal[0]}
                  cy={node.primaryTerminal[1]}
                  r="2.2"
                  fill="currentColor"
                  className={`${styles.ringVia} ${traceHighlightClass(node.id)}`}
                />
                <circle
                  cx={node.secondaryTerminal[0]}
                  cy={node.secondaryTerminal[1]}
                  r="2.2"
                  fill="#181c23"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  className={`${styles.pcbVia} ${traceHighlightClass(node.id)}`}
                />
              </g>
            ))}

            <g
              className={`${styles.hubVisual} ${
                hoveredNode === "hub" ? styles.hubVisualActive : ""
              }`}
            >
              <polygon
                points="190,168 270,168 282,180 282,260 270,272 190,272 178,260 178,180"
                fill="url(#impactChipPackage)"
                stroke="url(#impactChipEdge)"
                strokeOpacity="1"
                strokeWidth="1.25"
                filter="url(#impactHubGlow)"
              />
              <polygon
                points="190,173 270,173 277,180 277,260 270,267 190,267 183,260 183,180"
                fill="url(#impactBezelFrame)"
                stroke="url(#impactBezelEdge)"
                strokeWidth="1.25"
              />
              <polygon
                points="194,177 266,177 273,184 273,256 266,263 194,263 187,256 187,184"
                fill="url(#impactDieFill)"
                stroke="#090b0e"
                strokeWidth="1.25"
              />
              <rect
                x="187"
                y="177"
                width="86"
                height="86"
                fill="url(#impactChipTexture)"
                clipPath="url(#impactDieClip)"
                opacity=".12"
              />
              <path
                d="M 198 169 H 262"
                fill="none"
                stroke="url(#impactHubSheen)"
                strokeOpacity={hoveredNode === "hub" ? ".85" : ".65"}
                strokeWidth="1"
                strokeLinecap="round"
              />
              <g
                fill="none"
                stroke="url(#impactPinGradient)"
                strokeOpacity="1"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M 200 168 V 163 M 212 168 V 163 M 224 168 V 163 M 236 168 V 163 M 248 168 V 163 M 260 168 V 163" />
                <path d="M 200 272 V 277 M 212 272 V 277 M 224 272 V 277 M 236 272 V 277 M 248 272 V 277 M 260 272 V 277" />
                <path d="M 178 190 H 173 M 178 202 H 173 M 178 214 H 173 M 178 226 H 173 M 178 238 H 173 M 178 250 H 173" />
                <path d="M 282 190 H 287 M 282 202 H 287 M 282 214 H 287 M 282 226 H 287 M 282 238 H 287 M 282 250 H 287" />
              </g>
              <g
                fill="none"
                stroke="#c8a45d"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M 200 163 V 164.5 M 212 163 V 164.5 M 224 163 V 164.5 M 236 163 V 164.5 M 248 163 V 164.5 M 260 163 V 164.5" />
                <path d="M 200 277 V 275.5 M 212 277 V 275.5 M 224 277 V 275.5 M 236 277 V 275.5 M 248 277 V 275.5 M 260 277 V 275.5" />
                <path d="M 173 190 H 174.5 M 173 202 H 174.5 M 173 214 H 174.5 M 173 226 H 174.5 M 173 238 H 174.5 M 173 250 H 174.5" />
                <path d="M 287 190 H 285.5 M 287 202 H 285.5 M 287 214 H 285.5 M 287 226 H 285.5 M 287 238 H 285.5 M 287 250 H 285.5" />
              </g>
              <g
                fill="none"
                stroke="#d4af37"
                strokeWidth=".65"
                strokeLinecap="round"
                opacity=".7"
              >
                <path d="M 200 163 V 164.5 M 212 163 V 164.5 M 224 163 V 164.5 M 236 163 V 164.5 M 248 163 V 164.5 M 260 163 V 164.5" />
                <path d="M 200 277 V 275.5 M 212 277 V 275.5 M 224 277 V 275.5 M 236 277 V 275.5 M 248 277 V 275.5 M 260 277 V 275.5" />
                <path d="M 173 190 H 174.5 M 173 202 H 174.5 M 173 214 H 174.5 M 173 226 H 174.5 M 173 238 H 174.5 M 173 250 H 174.5" />
                <path d="M 287 190 H 285.5 M 287 202 H 285.5 M 287 214 H 285.5 M 287 226 H 285.5 M 287 238 H 285.5 M 287 250 H 285.5" />
              </g>
              <g style={{ color: "#10b981" }}>
                <path
                  d="M 178 180 L 190 168"
                  fill="none"
                  stroke="currentColor"
                  className={`${styles.chipCorner} ${
                    hoveredNode === "loads" ? styles.chipCornerActive : ""
                  }`}
                />
              </g>
              <g style={{ color: "#06b6d4" }}>
                <path
                  d="M 270 168 L 282 180"
                  fill="none"
                  stroke="currentColor"
                  className={`${styles.chipCorner} ${
                    hoveredNode === "vitals" ? styles.chipCornerActive : ""
                  }`}
                />
              </g>
              <g style={{ color: "#8b5cf6" }}>
                <path
                  d="M 178 260 L 190 272"
                  fill="none"
                  stroke="currentColor"
                  className={`${styles.chipCorner} ${
                    hoveredNode === "automation"
                      ? styles.chipCornerActive
                      : ""
                  }`}
                />
              </g>
              <g style={{ color: "#f59e0b" }}>
                <path
                  d="M 270 272 L 282 260"
                  fill="none"
                  stroke="currentColor"
                  className={`${styles.chipCorner} ${
                    hoveredNode === "releases" ? styles.chipCornerActive : ""
                  }`}
                />
              </g>
            </g>
          </svg>

          {impactNodes.map((node) => (
            <div
              key={node.id}
              className={`${styles.stageRing} ${
                hoveredNode === node.id
                  ? styles.stageRingActive
                  : hoveredNode === "hub"
                    ? styles.stageRingHubActive
                    : ""
              }`}
              style={{
                left: node.center[0] - 76,
                top: node.center[1] - 76,
                color: node.color,
              }}
              aria-hidden="true"
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <RadialVisual id={node.id} />
            </div>
          ))}

          <div
            className={`${styles.hubLabel} ${
              hoveredNode === "hub" ? styles.hubLabelActive : ""
            }`}
            aria-label="Engineering Impact"
            onMouseEnter={() => setHoveredNode("hub")}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <span>ENGINEERING</span>
            <span>IMPACT</span>
          </div>
        </div>

        <div className={`${styles.textColumn} ${styles.textColumnRight}`}>
          {[impactNodes[1], impactNodes[3]].map((node) => (
            <div className={styles.copySlot} key={node.id}>
              <ImpactCopy
                node={node}
                align="left"
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
              />
            </div>
          ))}
        </div>
      </div>

      <div className={styles.mobileGrid}>
        {impactNodes.map((node) => (
          <article
            key={node.id}
            className={`${styles.mobileNode} ${
              isHighlighted(node.id) ? styles.mobileNodeActive : ""
            }`}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <div className={styles.mobileVisual} style={{ color: node.color }}>
              <RadialVisual id={node.id} />
            </div>
            <ImpactCopy node={node} align="center" />
          </article>
        ))}
      </div>
    </Flex>
  );
}

function ImpactCopy({
  node,
  align,
  onMouseEnter,
  onMouseLeave,
}: {
  node: ImpactNode;
  align: "left" | "right" | "center";
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  return (
    <div
      className={`${styles.copyBlock} ${styles[`copyBlock${align}`]}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Heading
        as="h3"
        variant="heading-strong-m"
        className={styles.nodeTitle}
        wrap="balance"
        style={{ fontSize: "clamp(1rem, 1.3vw, 1.1rem)", whiteSpace: "nowrap" }}
      >
        {node.title}
      </Heading>
      <Text
        wrap="balance"
        onBackground="neutral-weak"
        variant="body-default-s"
        className={align === "center" ? styles.mobileDescription : undefined}
      >
        {node.description}
      </Text>
    </div>
  );
}

function RadialVisual({ id }: { id: ImpactNodeId }) {
  return (
    <svg
      viewBox="0 0 180 180"
      className={styles.radialSvg}
      aria-hidden="true"
    >
      <circle
        cx="90"
        cy="90"
        r="92"
        className={styles.radialBezel}
      />
      <circle
        cx="90"
        cy="90"
        r="89.25"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".28"
        strokeWidth="1.25"
        className={styles.radialHalo}
      />
      <circle
        cx="90"
        cy="90"
        r="83"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".85"
        strokeWidth="1.875"
        className={styles.radialBorder}
      />

      {id === "loads" && (
        <>
          {Array.from({ length: 32 }, (_, index) => (
            <line
              key={index}
              x1="90"
              y1={index % 4 === 0 ? "6" : "8"}
              x2="90"
              y2={index % 4 === 0 ? "16" : "13"}
              transform={`rotate(${index * 11.25} 90 90)`}
              stroke="currentColor"
              strokeOpacity={index % 4 === 0 ? ".8" : ".35"}
              strokeWidth={index % 4 === 0 ? "1.6" : "1.1"}
            />
          ))}
          <circle
            cx="90"
            cy="90"
            r="62.5"
            fill="none"
            stroke="currentColor"
            strokeOpacity=".2"
            strokeWidth="5.5"
          />
          <circle
            cx="90"
            cy="90"
            r="62.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray="160 393"
            transform="rotate(-135 90 90)"
          />
          <g transform="translate(90 58) scale(.9) translate(-90 -58)">
            <path
              d="M 96 39 L 82 57 H 91 L 86 77 L 102 53 H 93 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <text x="90" y="102" className={styles.metric}>
            -40%
          </text>
        </>
      )}

      {id === "vitals" && (
        <>
          <g transform="translate(90 56) scale(.92) translate(-90 -56)">
            <path
              d="M 39 60 A 59 59 0 0 1 141 60"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".2"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <path
              d="M 39 60 A 59 59 0 0 1 141 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeDasharray="92 200"
            />
          </g>
          <text x="90" y="82" className={styles.metric}>
            +25%
          </text>
          <circle
            cx="90"
            cy="124"
            r="21"
            fill="rgba(6, 182, 212, .08)"
            stroke="currentColor"
            strokeOpacity=".7"
            strokeWidth="1.6"
          />
          <text x="90" y="124" className={styles.badgeMetric}>
            99/100
          </text>
        </>
      )}

      {id === "automation" && (
        <>
          {Array.from({ length: 8 }, (_, index) => {
            const angle = (index * Math.PI) / 4 - Math.PI / 2;
            return (
              <circle
                key={index}
                cx={90 + Math.cos(angle) * 86.125}
                cy={90 + Math.sin(angle) * 86.125}
                r="2.7"
                fill="#09111d"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            );
          })}
          <g transform="translate(90 52) scale(.9) translate(-90 -52)">
            <path
              d="M 81 45 V 40 M 99 45 V 40 M 80 46 H 100 Q 104 46 104 50 V 58 Q 104 63 100 63 H 80 Q 76 63 76 58 V 50 Q 76 46 80 46 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="85" cy="53" r="1.2" fill="currentColor" />
            <circle cx="95" cy="53" r="1.2" fill="currentColor" />
          </g>
          <text x="90" y="95" className={styles.metric}>
            100%
          </text>
          <g transform="translate(90 126) scale(.9) translate(-90 -126)">
            <path
              d="M 67 126 H 78 Q 82 126 82 130 H 86 M 94 130 H 98 Q 102 130 102 126 H 113"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="64"
              cy="126"
              r="3"
              fill="#09111d"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle
              cx="90"
              cy="130"
              r="3"
              fill="#09111d"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle
              cx="116"
              cy="126"
              r="3"
              fill="#09111d"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
        </>
      )}

      {id === "releases" && (
        <>
          {Array.from({ length: 8 }, (_, index) => {
            const angle = (index * Math.PI) / 4 - Math.PI / 2;
            return (
              <circle
                key={index}
                cx={90 + Math.cos(angle) * 86.125}
                cy={90 + Math.sin(angle) * 86.125}
                r="2.7"
                fill="#09111d"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            );
          })}
          <g transform="translate(90 52) scale(.9) translate(-90 -52)">
            <path
              d="M 73 56 Q 73 50 80 50 Q 82 42 90 42 Q 99 42 100 51 Q 107 51 107 57 Q 107 63 100 63 H 80 Q 73 63 73 57 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <text x="90" y="95" className={styles.metric}>
            CI/CD
          </text>
          <g transform="translate(90 126) scale(.9) translate(-90 -126)">
            <path
              d="M 66 126 H 83 M 80 123 L 83 126 L 80 129 M 97 126 H 114 M 111 123 L 114 126 L 111 129"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="63"
              cy="126"
              r="3"
              fill="#09111d"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle
              cx="90"
              cy="126"
              r="3"
              fill="#09111d"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle
              cx="117"
              cy="126"
              r="3"
              fill="#09111d"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
        </>
      )}
    </svg>
  );
}
