import AOSInit from "@/components/Aos";
import TranslationBlocker from "../Notification";
import "../globals.css";
import { DM_Sans } from "next/font/google";
import localFont from "next/font/local";
import { ModalProvider } from "@/context/ModalProvider";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "700"],
});

const ppEiko = localFont({
  variable: "--font-heading",
  display: "swap",
  src: [
    {
      path: "../../public/fonts/PPEiko-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/PPEiko-Medium.woff",
      weight: "500",
      style: "normal",
    },
  ],
});

export const metadata = {
  other: {
    google: "notranslate",
  },
};

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return (
    <html
      lang="en"
      translate="no"
      className={`${dmSans.variable} ${ppEiko.variable} notranslate`}
    >
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body className="overflow-x-hidden notranslate" translate="no">
        <TranslationBlocker />
        <ModalProvider>
          <AOSInit />
          {children}
        </ModalProvider>
      </body>
    </html>
  );
}
