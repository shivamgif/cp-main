"use client"

import {
  AppShell,
  Group,
  NavLink,
  Stack,
  Switch,
  Text,
  Title,
  useMantineColorScheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconCopyOff } from "@tabler/icons-react";
import Link from "next/link"

function Navbar({ children }: any) {
  const [opened, { toggle }] = useDisclosure();
  const { setColorScheme, colorScheme } = useMantineColorScheme();

  return (
    <AppShell
      navbar={{
        width: 250,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Navbar p="md">
        <Stack>
          <Stack gap={0}>
            <Group gap={5}>
              <IconCopyOff size={40} />
              <Title>app</Title>
            </Group>
            <Text>anti-plagiarism-project</Text>
          </Stack>
          <Stack w={"100%"} gap={0}>
            <NavLink
              styles={{
                label: {
                  fontSize: "15pt",
                },
              }}
              component={Link}
              label="Overview"
              href="/"
            />
            <NavLink
              label="Challenges"
              styles={{
                label: {
                  fontSize: "15pt",
                },
              }}
              component={Link}
              href="/challenges"
            />
            <NavLink
              styles={{
                label: {
                  fontSize: "15pt",
                },
              }}
              component={Link}
              label="Review Cases"
              href="/review-cases"
            />
            <NavLink
              styles={{
                label: {
                  fontSize: "15pt",
                },
              }}
              component={Link}
              label="Settings"
              href="/settings"
            />
          </Stack>
          <Switch
            style={{
              position: "absolute",
              bottom: 10,
            }}
            color="gray"
            size="lg"
            label="Dark Mode"
            checked={colorScheme === "dark"}
            onChange={(event) => {
              if (colorScheme === "dark") {
                setColorScheme("light");
              } else {
                setColorScheme("dark");
              }
            }}
          />
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}

export default Navbar;
