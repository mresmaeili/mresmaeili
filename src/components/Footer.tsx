import { renderContent } from "@/app/resources";
import { Flex, IconButton, SmartLink, Text } from "@/once-ui/components";
import { useTranslations } from "next-intl";
// import { person, social } from '@/app/resources'

export const Footer = () => {
  const currentYear = 2026;

  const t = useTranslations();
  const { person, social } = renderContent(t);

  return (
    <Flex
      as="footer"
      position="relative"
      fillWidth
      padding="8"
      justifyContent="center"
    >
      <Flex
        fillWidth
        maxWidth="m"
        paddingY="8"
        paddingX="16"
        justifyContent="space-between"
        alignItems="center"
      >
        <Text variant="body-default-s" onBackground="neutral-strong">
          <Text onBackground="neutral-weak">© {currentYear} /</Text>
          <Text paddingX="4">{person.name}</Text>
        </Text>
        <Flex gap="16">
          {social.map(
            (item) =>
              item.link && (
                <IconButton
                  key={item.name}
                  href={item.link}
                  icon={item.icon}
                  tooltip={item.name}
                  aria-label={item.name}
                  size="s"
                  variant="ghost"
                />
              )
          )}
        </Flex>
      </Flex>
    </Flex>
  );
};
