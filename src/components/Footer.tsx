import { Flex } from "@/once-ui/components/Flex";
import { IconButton } from "@/once-ui/components/IconButton";
import { Text } from "@/once-ui/components/Text";

interface FooterProps {
  personName: string;
  social: Array<{ name: string; icon: string; link: string }>;
}

export const Footer = ({ personName, social }: FooterProps) => {
  const currentYear = 2026;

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
          <Text paddingX="4">{personName}</Text>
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
