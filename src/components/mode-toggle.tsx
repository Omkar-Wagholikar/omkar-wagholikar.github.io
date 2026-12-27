"use client";

import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";

export function ModeToggle(props: React.ComponentProps<typeof AnimatedThemeToggler>) {
  return <AnimatedThemeToggler {...props} />;
}
