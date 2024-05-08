"use client";

import { useSettings } from "./contexts/settingsProvider";
import { Stack, Text } from "@mantine/core";

export default function Overview() {
  const { userId, engineId } = useSettings().settings;
  return (
    <Stack>
      <Text>Overview Page:</Text>
      <Text>User ID: {userId}</Text>
      <Text>Engine ID: {engineId}</Text>
      <Text>API URL: {process.env.NEXT_PUBLIC_API_URL}</Text>
    </Stack>
  );
}
