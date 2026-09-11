import "./globals.css";
import { SiteFooter, SiteHeader, SkipLink } from "./site-chrome";

export const metadata = {
  title: "Zihao (Jason) Zhang",
  description:
    "Machine-learning systems and benchmarks tested against harder settings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
