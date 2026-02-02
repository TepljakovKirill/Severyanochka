import type { Metadata } from "next";
import "./globals.scss";


export const metadata: Metadata = {
  title: "Северяночка",
  description: "Магазин продуктов питания",
  icons: {
    icon: "/favicon.ico",       
    // apple: "/apple-touch-icon.png" // для iOS
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <div className="container">
          {children}
        </div>
      </body>
    </html>
  );
}
