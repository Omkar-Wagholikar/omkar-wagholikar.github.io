import Navbar from "@/components/navbar";
import { SideNav } from "@/components/side-nav";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { JsonLd } from "@/components/json-ld";
import { DATA } from "@/data/resume";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";
import { DotPattern } from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: "/" },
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
    },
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
        <html lang="en" suppressHydrationWarning>
            <body className={cn("min-h-screen bg-background font-sans antialiased")}>
                <JsonLd />
                <ThemeProvider attribute="class" defaultTheme="light">
                    <TooltipProvider delayDuration={0}>
                        <SideNav />
                        <div className="lg:pl-72">{children}</div>
                        <Navbar />
                    </TooltipProvider>
                    <DotPattern
                        className={cn(
                            "fixed -z-10 [mask-image:radial-gradient(500px_circle_at_center,white,transparent)]"
                        )}
                    />
                </ThemeProvider>
            </body>
        </html>
    );
}
