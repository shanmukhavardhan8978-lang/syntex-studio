import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Syntax Studio — Learn JavaScript by building",
  description: "A focused, hands-on JavaScript learning studio."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
