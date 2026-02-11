"use client";

import { getRandomColor } from "@/lib/color";
import { getEvent } from "@/lib/event";
import { toNumberFormat } from "@/lib/number";
import { cn } from "@/lib/utils";
import { Icon } from "@iconify/react/dist/iconify.js";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function BoardItem({
  point,
  name,
  no,
  isOwner,
}: {
  no: number;
  point: number;
  name: string;
  isOwner?: boolean;
}) {
  const [bgColor, setBgColor] = useState("");

  const event = getEvent();

  useEffect(() => {
    switch (no) {
      case 1:
        setBgColor(`#ffeb3b`);
        break;
      case 2:
        setBgColor(`#cfd8dc`);
        break;
      case 3:
        setBgColor(`#B87333`);
        break;

      default:
        const color = getRandomColor();
        setBgColor(`${color}`);
        break;
    }
  }, []);

  return (
    <div
      className={cn(
        "flex flex-row items-center rounded-lg py-2",
        no === 1 && "bg-yellow-200",
        no === 2 && "bg-slate-200",
        no === 3 && "bg-[#DEB187]",
        isOwner && "border border-orange-500",
      )}
    >
      <div className="flex grow-0 items-center justify-center">
        <p className="min-w-[40px] text-center text-gray-400">
          {no === 1 ? (
            <Icon icon="noto:trophy" fontSize={32} className="ml-1" />
          ) : no > 10 ? (
            "..."
          ) : (
            no
          )}
        </p>
      </div>
      <div
        className="max-w-[60px] grow-0 rounded-md"
        style={{
          backgroundColor: bgColor,
        }}
      >
        <Image
          src={
            event === "common"
              ? "/themes/common/bc-icon.png"
              : "/themes/lazyyycat/bc-icon.png"
          }
          alt={"brave cat"}
          width={50}
          height={50}
          className="rounded-md"
          style={{
            border:
              no === 1
                ? "#ffab00 4px solid"
                : no === 2
                  ? "#607d8b 3px solid"
                  : no === 3
                    ? "#5d4037 2px solid"
                    : "none",
            borderRadius: "6px",
          }}
        />
      </div>
      <div className="flex max-w-[180px] grow flex-col pl-3">
        <span className="flex flex-row items-center gap-1 text-2xl font-bold">
          <p> {toNumberFormat(point)} </p>
          {isOwner && (
            <Icon icon="mingcute:sword-fill" fontSize={20} color="#f57c00" />
          )}
        </span>
        <p className="line-clamp-1 text-xs">{name.toUpperCase()}</p>
      </div>
    </div>
  );
}
