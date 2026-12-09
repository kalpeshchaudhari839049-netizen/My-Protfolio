import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kalpesh Chaudhari | Data Science Developer",
  description: "Portfolio of Kalpesh Vilas Chaudhari, B.Tech Computer Science (Data Science) student.",
  applicationName: "Kalpesh Chaudhari Portfolio",
  keywords: ["Kalpesh Chaudhari", "Data Science", "Software Developer", "Python", "Portfolio"],
  openGraph: {
    type: "website",
    title: "Kalpesh Chaudhari | Data Science Developer",
    description: "Portfolio of Kalpesh Vilas Chaudhari, B.Tech Computer Science (Data Science) student.",
    siteName: "Kalpesh Chaudhari Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Kalpesh Chaudhari | Data Science Developer",
    description: "Portfolio of Kalpesh Vilas Chaudhari, B.Tech Computer Science (Data Science) student.",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
