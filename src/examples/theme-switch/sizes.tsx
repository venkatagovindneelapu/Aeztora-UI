"use client";

import { ThemeSwitch } from "@/components/ui/theme-switch";

export default function ThemeSwitchSizes() {
  return (
    <div className="grid grid-cols-3 items-center justify-items-center gap-x-8 gap-y-5">
      <ThemeSwitch size="sm" />
      <ThemeSwitch defaultValue="dark" />
      <ThemeSwitch size="lg" />
      <ThemeSwitch look="track" size="sm" />
      <ThemeSwitch look="track" defaultValue="dark" />
      <ThemeSwitch look="track" size="lg" />
    </div>
  );
}
