import { getServerSession } from "next-auth";
// import { Inter } from "next/font/google";

import SessionProvider from "./components/SessionProvider";
import "./globals.css";
import RootClient from "./root-client";

// const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Brave Cat",
  description: "Brave Cat",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();

  return (
    <html lang="en">
      {/* <body className={inter.className}> */}
      <body>
        <SessionProvider session={session}>
          <RootClient>{children}</RootClient>
        </SessionProvider>
      </body>
    </html>
  );
}
