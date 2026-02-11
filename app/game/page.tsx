"use client";

import { Icon } from "@iconify/react";
import Cookies from "js-cookie";
import { signIn } from "next-auth/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import Countdown, { CountdownTimeDelta } from "react-countdown";
import { v4 as uuidv4 } from "uuid";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  URL_GAME_END,
  URL_GAME_START,
  URL_REWARDS_CONDITION,
} from "@/constant/url";
import { useWindowSize } from "@/hook/useWindowSize";
import { getDateOfWeekday } from "@/lib/calendar";
import { getEvent } from "@/lib/event";
import { request } from "@/lib/request";
import { cn } from "@/lib/utils";
import { isIOS } from "react-device-detect";
import Leaderboard from "../components/leaderboard";

var tranId = "";
var pointSubmit = 0;
var end = true;
var initUUID = "";

const APP_VERSION = `${process.env.NEXT_PUBLIC_APP_VERSION}` || "";

export default function Home() {
  // const [tranId, setTranId] = useState('');
  const [displayName, setDisplayName] = useState("");
  const [isReady, setIsReady] = useState(false);
  const [point, setPoint] = useState(0);
  // const [isReload, setIsReload] = useState(false);

  const { width, height } = useWindowSize();
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [isEnd, setIsEnd] = useState(false);
  // const [leaderboard, setLeaderboard] = useState(data);

  const event = getEvent();

  const generateUUID = async () => {
    initUUID = uuidv4();

    let userId = Cookies.get("bc-uuid");

    if (!userId) {
      userId = initUUID;
    }

    try {
      await signIn("credentials", {
        redirect: false,
        name: `Guest-${userId}`,
        uuid: `${userId}`,
        type: "guest",
        device: "Web",
      });
    } catch (error) {
      console.log("error credentials", error);
    }
    Cookies.set("bc-uuid", userId);
  };

  const requestRewardCondition = async () => {
    const res = await request(URL_REWARDS_CONDITION);

    if (res?.success) {
      Cookies.set("bc-point", res.data.point);
    }
  };

  const requestGameStart = async () => {
    const res = await request(URL_GAME_START, {
      device: "Web",
    });

    if (res && res.success) {
      // setTranId(res.data.id);
      tranId = res.data.id;
    }
  };

  const requestGameEnd = async () => {
    await request(URL_GAME_END, {
      id: tranId,
      displayName: Cookies.get("bc-display-name") ?? `Guest-${initUUID}`,
      device: "Web",
      point: pointSubmit,
    });
  };

  useEffect(() => {
    // console.log('useEffect []');

    generateUUID();
    requestRewardCondition();

    try {
      // console.log('addEventListener: [message]');

      window.addEventListener("message", async (event) => {
        if (event.data.name) {
          // console.log('| === start === |');
          // end = false;
          // await requestGameStart();

          setDisplayName(event.data.name);
          Cookies.set("bc-display-name", event.data.name);
        }

        if (event.data.ready) {
          setIsReady(true);
        }

        if (event.data.start) {
          // console.log('| === start === |');
          end = false;
          setIsEnd(false);
          await requestGameStart();
          setPoint(0);
        }

        if (event.data.end) {
          // console.log('| === end === |');
          end = true;
          setIsEnd(true);
          await requestGameEnd();
          setPoint(-1);
        }

        if (event.data.restart) {
          // console.log('| === restart === |');
          setPoint(0);
          setIsEnd(false);

          pointSubmit = 0;
        }

        if (event.data.point) {
          // console.log('| === point === |');
          setPoint(parseInt(event.data.point));
          pointSubmit = parseInt(event.data.point);
        }
      });
    } catch (error) {
      // console.error('error: ', error);
    }

    if (!isIOS) {
      if (event === "common") {
        setIframeSrc(`/brave-cat/index.html`);
      } else {
        setIframeSrc(`/lazyyycat/index.html`);
      }
    } else {
      if (event === "common") {
        setIframeSrc(`/brave-cat-ios/index.html`);
      } else {
        setIframeSrc(`/lazyyycat-ios/index.html`);
      }
    }
  }, []);

  useEffect(() => {
    // console.log('useEffect [iframeSrc]');

    if (width > height) {
      setOpen(true);
    }
  }, [iframeSrc]);

  let pending = false;

  useEffect(() => {
    // console.log('useEffect [pending]');
    async function beforeUnload(e: BeforeUnloadEvent) {
      if (!end) {
        await requestGameEnd();
      }
      if (!pending) return;
      e.preventDefault();
    }

    window.addEventListener("beforeunload", beforeUnload);

    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
    };
  }, [pending]);

  const renderer = ({
    days,
    hours,
    minutes,
    seconds,
    completed,
  }: CountdownTimeDelta) => {
    if (completed) {
      // Render a completed state
      return <p className="text-red-500">End event</p>;
    } else {
      // Render a countdown
      return (
        <span>
          <b className="text-orange-500">{days}</b>
          <span className="mx-2">Day{days > 1 ? "s" : ""}</span>
          <b className="text-orange-500">
            {hours.toLocaleString("en-US", {
              minimumIntegerDigits: 2,
              useGrouping: false,
            })}
            :
            {minutes.toLocaleString("en-US", {
              minimumIntegerDigits: 2,
              useGrouping: false,
            })}
            :
            {seconds.toLocaleString("en-US", {
              minimumIntegerDigits: 2,
              useGrouping: false,
            })}
          </b>
        </span>
      );
    }
  };

  return (
    <main
      className={cn(
        "flex min-h-screen flex-col items-center justify-center",
        "bg-[#FEBE68]",
        event === "common"
          ? "bg-[url('/themes/common/warter_mark.png')]"
          : "bg-[url('/themes/lazyyycat/warter_mark.png')]",
      )}
    >
      <div
        className={cn(
          "absolute mb-20 animate-jump-out animate-delay-[3000ms]",
          isReady ? "hidden" : "block",
        )}
      >
        <Image
          src={"/tomitech-logo.svg"}
          width={160}
          height={160}
          alt={"tomitech24"}
          className="aspect-square animate-jump-in animate-delay-[500ms]"
          priority
        />
        <br />
        <Image
          src={"/tomitech-name-logo.svg"}
          width={160}
          height={20}
          alt={"tomitech 24"}
          className="mb-80 animate-jump-in animate-delay-[800ms]"
          priority
        />
      </div>

      <div
        className={cn(
          "absolute mb-80 flex animate-jump-in flex-col items-center justify-center animate-delay-[3000ms]",
          isReady ? "hidden" : "block",
        )}
      >
        <Image
          src={"/loading.png"}
          width={160}
          height={160}
          alt={"loading..."}
          className="aspect-square animate-spin animate-duration-[3000ms]"
          priority
        />
      </div>

      {iframeSrc && (
        <iframe
          src={iframeSrc}
          style={{
            //  width: "100vw",
            height: "100vh",
            aspectRatio: 9 / 16,
          }}
          allowFullScreen
          frameBorder="0"
          scrolling="yes"
          seamless
        ></iframe>
      )}

      <p className="absolute bottom-2 left-3 z-20 text-xs text-gray-200">
        v{APP_VERSION}
      </p>

      <Popover open={open}>
        <PopoverTrigger asChild className="absolute bottom-3 right-3 z-20">
          <Button
            variant={"outline"}
            size={"icon"}
            className="border border-orange-400 bg-orange-100 hover:bg-orange-200"
            onClick={() => {
              setOpen(!open);
            }}
          >
            <Icon icon="noto:trophy" fontSize={26} color="#ff6d00" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          // className="mr-3 h-[580px] max-h-[580px] w-80 border-2 border-orange-400"
          className={cn(
            "mr-3 h-[580px] max-h-[580px] w-80",
            "border-none bg-transparent shadow-none",
            event === "common"
              ? "bg-[url('/themes/common/bg-leaderboard.png')]"
              : "bg-[url('/themes/lazyyycat/bg-leaderboard.png')]",
          )}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
          }}
        >
          <div className="grid gap-4">
            <div className="space-y-2 text-center">
              <h4 className="text-white-outline text-2xl font-bold leading-none text-orange-500">
                Leaderboard
              </h4>
              <span className="flex justify-center gap-2 pt-4 text-sm text-muted-foreground">
                <p>End </p>
                <Countdown
                  date={getDateOfWeekday("sunday", true)}
                  renderer={renderer}
                />
              </span>
            </div>
            <Leaderboard
              point={point}
              // name={Cookies.get("bc-display-name") ?? `Guest-${initUUID}`}
              name={displayName ?? `Guest-${initUUID}`}
              end={isEnd}
            />
          </div>
        </PopoverContent>
      </Popover>
    </main>
  );
}

export const dynamic = "force-static";
