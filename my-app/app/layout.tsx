import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Temperature Conversion",
  description: "Dự án đổi nhiệt độ của tôi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}