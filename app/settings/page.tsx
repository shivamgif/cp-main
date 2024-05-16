"use client"

import { Select, Stack, Text, Title } from "@mantine/core"
import { useSettings } from "../contexts/settingsProvider"

export default function Settings() {
  const { settings, setSettings } = useSettings()

  if (!settings || !setSettings) return null

  return (
    <Stack p={10}>
      <Title>Settings</Title>
      <Stack p={20} w={"80%"}>
        <Select
          label={
            <Text size="xl" fw={700}>
              User
            </Text>
          }
          data={[
            { value: "1", label: "User 1" },
            { value: "2", label: "User 2" },
          ]}
          value={settings.userId?.toString()}
          onChange={(value) => {
            if (!value) return
            setSettings((prev) => {
              const newSettings = { ...prev, userId: Number(value) }
              localStorage.setItem("settings", JSON.stringify(newSettings))
              return newSettings
            })
          }}
        />
        <Select
          label={
            <Text size="xl" fw={700}>
              Engine
            </Text>
          }
          data={[
            { value: "1", label: "Engine 1" },
            { value: "2", label: "Engine 2" },
          ]}
          value={settings.engineId?.toString()}
          onChange={(value) => {
            if (!value) return
            setSettings((prev) => {
              const newSettings = { ...prev, engineId: Number(value) }
              localStorage.setItem("settings", JSON.stringify(newSettings))
              return newSettings
            })
          }}
        />
      </Stack>
    </Stack>
  )
}
