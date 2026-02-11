import Image from "next/image";
import Link from "next/link";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brave Cat",
  description: "Brave Cat",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}

      <Link
        target="_blank"
        href="https://discord.gg/c3ZWBjZSyh"
        className="fixed bottom-4 right-4 z-50 rounded-full"
      >
        <Image
          src="/social/discord.webp"
          width={60}
          height={60}
          alt="discord"
        />
      </Link>
    </>
  );
}
