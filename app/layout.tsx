import type { Metadata, Viewport } from "next";
import { Archivo, Besley, Nanum_Pen_Script, Noto_Sans_Myanmar } from "next/font/google";
import { profile } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Headings: a Clarendon, the face of ledgers and printed notices.
const besley = Besley({
  subsets: ["latin"],
  variable: "--font-besley",
  display: "swap",
});

// Khant's red pen: corrections, margin comments and verdicts.
const pen = Nanum_Pen_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pen",
  display: "swap",
});

// Only used by the Pyaw sample, so it isn't preloaded.
const myanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["500"],
  variable: "--font-myanmar",
  display: "swap",
  preload: false,
});

const description =
  "Co-founder and CFO at Sonar AI and final-year AI and computer engineering student at CMKL University. I find the problem worth solving and get a team to build the fix.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: "Khant Phyo Wai | Product and AI systems",
  description,
  alternates: { canonical: "/" },
  // Listing icons here replaces Next's automatic tag for app/icon.svg, so every
  // icon is declared. public/favicon.ico (16, 32 and 48 px, rasterised from
  // icon.svg) covers Safari and crawlers that skip SVG; its 32x32 size keeps
  // Chrome and Firefox on the sharper SVG.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "profile",
    url: "/",
    title: "Khant Phyo Wai | Product and AI systems",
    description,
    siteName: "Khant Phyo Wai",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Khant Phyo Wai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Khant Phyo Wai",
    description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#10151d" },
  ],
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.url,
  email: `mailto:${profile.email}`,
  jobTitle: "Co-founder and CFO",
  worksFor: { "@type": "Organization", name: "Sonar AI", url: "https://sonaraudiobooks.com" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "CMKL University" },
  sameAs: Object.values(profile.links),
};

// Applied before first paint so a visitor's theme and side-comment choices
// don't flash back to the defaults on reload.
const prefsScript = `try{var d=document.documentElement,t=localStorage.getItem("kp-theme");if(t==="light"||t==="dark")d.dataset.theme=t;if(localStorage.getItem("kp-annotations")==="off")d.dataset.annotations="off"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: prefsScript may set data attributes on <html>
    // before React hydrates.
    <html
      lang="en"
      className={`${archivo.variable} ${besley.variable} ${pen.variable} ${myanmar.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
