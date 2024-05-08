"use client";

import {
  createContext,
  useEffect,
  useState,
  useContext,
  ReactNode,
} from "react";
import { Dispatch, SetStateAction } from "react";

type Settings = {
  userId: string | undefined;
  engineId: string | undefined;
};

const SettingsContext = createContext<{
  settings: Settings;
  setSettings: Dispatch<SetStateAction<Settings>> | undefined;
}>({
  settings: {
    userId: undefined,
    engineId: undefined,
  },
  setSettings: undefined,
});

export const useSettings = () => useContext(SettingsContext);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<Settings>({
    userId: undefined,
    engineId: undefined,
  });

  useEffect(() => {
    const storedSettings = localStorage.getItem("settings");
    if (storedSettings) {
      setSettings(JSON.parse(storedSettings));
    }
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};
