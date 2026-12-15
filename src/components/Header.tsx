"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { Flex } from "@/once-ui/components/Flex";
import { ToggleButton } from "@/once-ui/components/ToggleButton";
import styles from "@/components/Header.module.scss";

import { display, i18n, routes } from "@/app/resources/config";

import { getLocalePathname, routing } from "@/i18n/routing";
import { Locale, usePathname, useRouter } from "@/i18n/routing";

interface HeaderProps {
  location: string;
  homeLabel: string;
  aboutLabel: string;
  workLabel: string;
}

type TimeDisplayProps = {
  timeZone: string;
  locale?: string; // Optionally allow locale, defaulting to 'en-GB'
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({
  timeZone,
  locale = "en-GB",
}) => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const timeString = new Intl.DateTimeFormat(locale, options).format(now);
      setCurrentTime(timeString);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);

    return () => clearInterval(intervalId);
  }, [timeZone, locale]);

  return (
    <span
      className={styles.clock}
      style={{ visibility: currentTime ? "visible" : "hidden" }}
    >
      {currentTime || "00:00:00"}
    </span>
  );
};

export default TimeDisplay;

export const Header = ({
  location,
  homeLabel,
  aboutLabel,
  workLabel,
}: HeaderProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname() ?? "";
  const params = useParams();
  const routeLocale =
    typeof params?.locale === "string"
      ? params.locale
      : params?.locale?.[0] ?? routing.defaultLocale;

  function handleLanguageChange(locale: string) {
    const nextLocale = locale as Locale;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <Flex
      style={{ height: "fit-content" }}
      className={styles.position}
      as="header"
      zIndex={9}
      fillWidth
      padding="8"
      justifyContent="center"
    >
      <Flex
        paddingLeft="12"
        fillWidth
        alignItems="center"
        textVariant="body-default-s"
      >
        {display.location && <Flex hide="s">{location}</Flex>}
      </Flex>
      <Flex fillWidth justifyContent="center">
        <Flex
          background="surface"
          border="neutral-medium"
          borderStyle="solid-1"
          radius="m-4"
          shadow="l"
          padding="4"
          justifyContent="center"
        >
          <Flex gap="4" textVariant="body-default-s">
            {routes["/"] && (
              <ToggleButton
                prefixIcon="home"
                href={getLocalePathname(routeLocale, "/")}
                prefetch={false}
                selected={pathname === "/"}
                aria-label="Home"
              >
                <Flex paddingX="2" hide="s">
                  {homeLabel}
                </Flex>
              </ToggleButton>
            )}
            {routes["/about"] && (
              <ToggleButton
                prefixIcon="person"
                href={getLocalePathname(routeLocale, "/about")}
                prefetch={false}
                selected={pathname === "/about"}
                aria-label="About"
              >
                <Flex paddingX="2" hide="s">
                  {aboutLabel}
                </Flex>
              </ToggleButton>
            )}
            {routes["/work"] && (
              <ToggleButton
                prefixIcon="grid"
                href={getLocalePathname(routeLocale, "/work")}
                prefetch={false}
                selected={pathname.startsWith("/work")}
                aria-label="Work"
              >
                <Flex paddingX="2" hide="s">
                  {workLabel}
                </Flex>
              </ToggleButton>
            )}
            {/* { routes['/blog'] && (
                            <ToggleButton
                                prefixIcon="book"
                                href={getLocalePathname(routeLocale, "/blog")}
                                selected={pathname.startsWith('/blog')}>
                                <Flex paddingX="2" hide="s">{blog.label}</Flex>
                            </ToggleButton>
                        )} */}
            {/* {routes["/gallery"] && (
              <ToggleButton
                prefixIcon="gallery"
                href={getLocalePathname(routeLocale, "/gallery")}
                selected={pathname.startsWith("/gallery")}
              >
                <Flex paddingX="2" hide="s">
                  {gallery.label}
                </Flex>
              </ToggleButton>
            )} */}
          </Flex>
        </Flex>
      </Flex>
      <Flex fillWidth justifyContent="flex-end" alignItems="center">
        <Flex
          paddingRight="12"
          justifyContent="flex-end"
          alignItems="center"
          textVariant="body-default-s"
          gap="20"
        >
          {routing.locales.length > 1 && (
            <Flex
              background="surface"
              border="neutral-medium"
              borderStyle="solid-1"
              radius="m-4"
              shadow="l"
              padding="4"
              gap="2"
              justifyContent="center"
            >
              {i18n &&
                routing.locales.map((locale, index) => (
                  <ToggleButton
                    key={index}
                    selected={params?.locale === locale}
                    onClick={() => handleLanguageChange(locale)}
                    className={
                      (isPending && "pointer-events-none opacity-60") || ""
                    }
                  >
                    {locale.toUpperCase()}
                  </ToggleButton>
                ))}
            </Flex>
          )}
          <Flex hide="s">
            {display.time && <TimeDisplay timeZone={location} />}
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};
