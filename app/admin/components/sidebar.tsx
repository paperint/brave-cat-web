"use client";

import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { getEvent } from "@/lib/event";
import { cn } from "@/lib/utils";
import {
  CreditCard,
  Gamepad2Icon,
  LayoutDashboard,
  Ticket,
  User,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const menuList = [
    {
      link: "./dashboard",
      text: "Dashboard",
      icon: <LayoutDashboard />,
    },
    {
      link: "./user",
      text: "User",
      icon: <User />,
    },
    {
      link: "./game-logs",
      text: "Game Logs",
      icon: <Gamepad2Icon />,
    },
    {
      link: "./purchase",
      text: "Purchase",
      icon: <CreditCard />,
    },
    {
      link: "./code",
      text: "Code",
      icon: <Ticket />,
    },
    // {
    //   link: "./ads",
    //   text: "Advertisements",
    //   icon: <Podcast />,
    // },
  ];

  const currentPath = pathname.replace("/admin/", "./");
  const event = getEvent();

  return (
    <div className="sticky top-0 flex h-dvh w-[220px] flex-col justify-between py-4">
      <div>
        <div className="flex flex-row items-center justify-start gap-2">
          <Image
            // src=
            src={
              event === "common"
                ? "/themes/common/bc-icon.png"
                : "/themes/lazyyycat/bc-icon.png"
            }
            width={40}
            height={40}
            className="rounded-full"
            alt="logo"
          />
          <h1 className="ml-2 py-3 text-3xl font-bold text-orange-500">
            Brave Cat
          </h1>
        </div>
        <h2 className="ml-2 py-2 text-sm font-bold text-gray-400">
          Navigation
        </h2>

        <ul className="hide-bullet">
          {menuList.map((option: any, index: number) => (
            <li
              className={cn(
                "mx-1 rounded-md py-1 hover:bg-orange-50",
                currentPath === option.link && "bg-orange-200",
              )}
              key={`menu-${index}`}
            >
              <Link href={option.link}>
                <span className="flex h-9 flex-row items-center gap-4 pl-3">
                  {option.icon} {option.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Button
        variant={"outline"}
        className="text-orange-500"
        onClick={() => {
          signOut({
            callbackUrl: "/login",
          });
        }}
      >
        Sign Out
      </Button>
    </div>
  );
}
