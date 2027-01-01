import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FAIRUZA — Connect. Create. Grow.",
  description: "A global place to connect, create, share and grow.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
