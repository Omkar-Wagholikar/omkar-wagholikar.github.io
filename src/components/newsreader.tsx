"use client";

import { useEffect, useState } from "react";

/** Fetch the stylesheet early, but let the page paint even when Google Fonts is slow. */
export function Newsreader() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    // This is mounted once by the App Router root layout, across all routes.
    // eslint-disable-next-line @next/next/no-page-custom-font
    <link
      rel="stylesheet"
      media={ready ? "all" : "print"}
      href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..700&display=swap"
    />
  );
}
