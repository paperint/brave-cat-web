"use client";

import Image from "next/image";

import { useBreakpoints } from "@/hook/device-sizes";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function Landing() {
  const { isXs } = useBreakpoints();

  return (
    <div
      className={cn(
        "flex h-screen flex-row items-start justify-center bg-cover bg-center bg-no-repeat py-10",
      )}
      style={{
        backgroundImage: isXs
          ? `url('/home/cover_m.webp')`
          : `url('/home/cover.webp')`,
      }}
    >
      <div className={cn("hidden", "w-1/2 md:block")}>
        {/* <AspectRatio ratio={9 / 16}>
          <video width="100%" height="100%" controls preload="none" muted autoPlay loop>
            <source src="/videos/brave_cat_demo.mp4" type="video/mp4" />
            <track
              src="/videos/brave_cat_demo.mp4"
              kind="captions"
              srcLang="th"
              label="บริษัท ป ศิริยนต์โฟล์คลิฟ จำกัด"
            />
            Your browser does not support the video tag.
          </video>
        </AspectRatio> */}
        {/* <video width="216" height="384" controls preload="none">
          <source src="/videos/brave_cat_demo.mp4" type="video/mp4" />
          <track src="/videos/brave_cat_demo.mp4" kind="subtitles" srcLang="en" label="English" />
          Your browser does not support the video tag.
        </video> */}
      </div>
      <div
        className={cn(
          "container flex h-full w-full flex-col items-center justify-between text-center",
          "md:w-1/2 md:justify-center md:gap-6 md:pb-40",
        )}
      >
        <Image
          src="/logo.webp"
          width={280}
          height={146}
          alt="logo"
          className="animate-bounce"
        />
        <div>
          <br />
          {/* <b className="text-white">COMING SOON</b> */}
          <div
            className={cn(
              "mt-2 flex flex-col justify-end gap-2",
              "gap-4 md:flex-row",
            )}
          >
            <Link href={"/game"} target="_blank">
              <Image
                src="/home/btn_web.webp"
                width={140}
                height={41}
                alt="logo"
                className="hover:animate-jump hover:cursor-pointer"
              />
            </Link>
            <Link
              href={"https://apps.apple.com/app/id6503435610"}
              target="_blank"
            >
              <Image
                src="/home/btn_app_store.webp"
                width={140}
                height={41}
                alt="logo"
                className="hover:animate-jump hover:cursor-pointer"
              />
            </Link>
            <Link
              href={
                "https://play.google.com/store/apps/details?id=com.TomiTech24.BraveCat"
              }
              target="_blank"
            >
              <Image
                src="/home/btn_play_store.webp"
                width={140}
                height={41}
                alt="logo"
                className="hover:animate-jump hover:cursor-pointer"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
