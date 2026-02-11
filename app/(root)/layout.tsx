import dayjs from "dayjs";
import buddhistEra from "dayjs/plugin/buddhistEra";
import { ArrowUpToLine, Dot, Mail } from "lucide-react";

import Image from "next/image";
import Link from "next/link";

import type { Metadata } from "next";

import { ScrollToTop } from "@/components/common/scroll-to-top";
import "../globals.css";

export const metadata: Metadata = {
  title: "Brave Cat",
  description: "Brave Cat",
};

dayjs.extend(buddhistEra);
dayjs().format("BBBB BB");

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}

      <div className="bg-[#052E41] text-center text-sm text-white">
        <br />
        <br />
        <div className="flex flex-row flex-wrap justify-center gap-1">
          <a href="/privacyPolicy" className="hover:underline">
            Privacy Policy
          </a>
          <Dot />
          <a href="/termsAndConditions" className="hover:underline">
            Terms and Conditions
          </a>
          <Dot />
          <a
            href="mailto:tomitech24.official@tomitech24.com"
            className="hover:underline"
          >
            Contact us
          </a>
        </div>
        <br />
        Copyright © {new Date().getFullYear()} [Tomi Tech 24] | All Rights
        Reserved.
        <br />
        <br />
        <br />
        <br className="md:hidden" />
        <br className="md:hidden" />
        <br className="md:hidden" />
        <br className="md:hidden" />
        <br className="md:hidden" />
        <br className="md:hidden" />
        <br className="md:hidden" />
        <br className="md:hidden" />
        <br className="md:hidden" />
      </div>
      <div className="sticky bottom-0 right-4 z-50 flex h-0 w-full flex-col items-end justify-end gap-2 pr-2">
        <div className="bottom-40 rounded-full pr-2">
          <ScrollToTop>
            <ArrowUpToLine />
          </ScrollToTop>
        </div>

        <Link
          href="mailto:tomitech24.official@tomitech24.com"
          className="rounded-full"
        >
          <div className="h-14 w-14 rounded-full bg-white p-4">
            <Mail />
          </div>
        </Link>

        <Link
          target="_blank"
          href="https://discord.gg/c3ZWBjZSyh"
          className="bottom-4 right-4 rounded-full"
        >
          <Image
            src="/social/discord.webp"
            width={56}
            height={56}
            alt="discord"
          />
        </Link>
        <br />
      </div>
    </>
  );
}
