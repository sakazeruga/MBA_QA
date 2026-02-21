import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { Navbar } from "@/components/Navbar";
import { AuthModal } from "@/components/AuthModal";

export const metadata: Metadata = {
  title: "MBA Insight Catalyst — MBAホルダーの知見を資産化するQ&Aプラットフォーム",
  description: "MBA取得者のみが回答者となれるクローズドな知見共有プラットフォーム。AIによる4軸評価で回答の質を可視化。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>
          <Navbar />
          <AuthModal />
          <main>{children}</main>
          <footer className="footer">
            <p>© 2025 MBA Insight Catalyst. All rights reserved.</p>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
