import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { JsonLd } from "@/components/json-ld";
import { DATA } from "@/data/resume";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const schibsted = localFont({
    src: "./fonts/schibsted-grotesk-latin.woff2",
    weight: "400 900",
    display: "swap",
    variable: "--font-schibsted",
});

const shrikhand = localFont({
    src: "./fonts/shrikhand-400-latin.woff2",
    weight: "400",
    display: "swap",
    variable: "--font-shrikhand",
});

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#640d5f" },
        { media: "(prefers-color-scheme: dark)", color: "#640d5f" },
    ],
};

export const metadata: Metadata = {
    manifest: "/manifest.webmanifest",
    metadataBase: new URL(SITE_URL),
    alternates: {
        canonical: "/",
        types: { "application/rss+xml": "/feed.xml" },
    },
    title: {
        default: SITE_TITLE,
        template: `%s | ${DATA.name}`,
    },
    description: SITE_DESCRIPTION,
    openGraph: {
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        siteName: `${DATA.name}`,
        locale: "en_US",
        type: "profile",
        firstName: "Omkar",
        lastName: "Wagholikar",
        images: [OG_IMAGE],
    },
    authors: [{ name: DATA.name, url: SITE_URL }],
    creator: DATA.name,
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    twitter: {
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        card: "summary_large_image",
        images: [OG_IMAGE],
    },
    verification: {
        google: "",
        yandex: "",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={cn(schibsted.variable, shrikhand.variable)} suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: "try{if(localStorage.getItem('rail')==='collapsed')document.documentElement.dataset.rail='collapsed'}catch(e){}",
                    }}
                />
                <link rel="describedby" type="text/plain" href="/llms.txt" />
                <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Full profile (plain text)" />
            </head>
            <body className={cn("min-h-screen bg-background font-sans antialiased")}>
                <a
                    href="#main"
                    className="sr-only fixed left-4 top-4 z-[100] rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background focus:not-sr-only"
                >
                    Skip to content
                </a>
                <JsonLd />
                <ThemeProvider attribute="class" defaultTheme="light">
                    <TooltipProvider delayDuration={0}>
                        {children}
                        <Navbar />
                    </TooltipProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
