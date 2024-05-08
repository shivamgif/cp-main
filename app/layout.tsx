import { ColorSchemeScript, MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { theme } from "../theme";
import Navbar from "./components/Navbar";
import { SettingsProvider } from "./contexts/settingsProvider";

export const metadata = {
  title: "Anti-Plagiarism-Project",
  description: "Anti-Plagiarism-Project",
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en">
      <head>
        <ColorSchemeScript />
        <link rel="shortcut icon" href="/favicon.svg" />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body>
        <MantineProvider theme={theme}>
          <SettingsProvider>
            <Navbar>{children}</Navbar>
          </SettingsProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
