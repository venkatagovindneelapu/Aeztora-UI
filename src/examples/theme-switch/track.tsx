"use client";

import * as React from "react";
import { ThemeSwitch, type ThemeName } from "@/components/ui/theme-switch";

export default function ThemeSwitchTrack() {
  const [theme, setTheme] = React.useState<ThemeName>("dark");

  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-4 rounded-xl bg-card p-4 shadow-raised ring-1 ring-foreground/10">
      <div className="text-sm">
        <p className="font-medium">Appearance</p>
        <p aria-live="polite" className="mt-0.5 text-muted-foreground">
          {theme === "dark" ? "Dark, easy on the eyes at night" : "Light, easy to read in the sun"}
        </p>
      </div>
      <ThemeSwitch look="track" value={theme} onValueChange={setTheme} />
    </div>
  );
}
