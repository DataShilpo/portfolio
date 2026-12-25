import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Uttam Kumar Mondal | Full-Stack AI Engineer",
  description: "Portfolio of Uttam Kumar Mondal — Full-Stack AI Engineer building AI agents, RAG systems, and intelligent automation.",
  openGraph: { title: "Uttam Kumar Mondal | Full-Stack AI Engineer", description: "Building practical AI-powered software and intelligent workflows.", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
