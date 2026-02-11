"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui-custom/carousel";
import { useBreakpoints } from "@/hook/device-sizes";
import { cn } from "@/lib/utils";
import Image from "next/image";

import { useState } from "react";

const weapons = [
  {
    name: "Sword",
    image: "/home/weapon/w_01.webp",
    radar: "/home/weaponRadar/r_w_01.webp",
    rarity: "Rare",
  },
  {
    name: "Buckler",
    image: "/home/weapon/w_02.webp",
    radar: "/home/weaponRadar/r_w_02.webp",
    rarity: "Rare",
  },
  {
    name: "Bow",
    image: "/home/weapon/w_03.webp",
    radar: "/home/weaponRadar/r_w_03.webp",
    rarity: "Rare",
  },
  {
    name: "Shuriken",
    image: "/home/weapon/w_05.webp",
    radar: "/home/weaponRadar/r_w_05.webp",
    rarity: "Rare",
  },
  {
    name: "Wood Club",
    image: "/home/weapon/w_07.webp",
    radar: "/home/weaponRadar/r_w_07.webp",
    rarity: "Rare",
  },
  {
    name: "Trident",
    image: "/home/weapon/w_10.webp",
    radar: "/home/weaponRadar/r_w_10.webp",
    rarity: "Rare",
  },
  {
    name: "Lance",
    image: "/home/weapon/w_11.webp",
    radar: "/home/weaponRadar/r_w_11.webp",
    rarity: "Rare",
  },
  {
    name: "Katana",
    image: "/home/weapon/w_12.webp",
    radar: "/home/weaponRadar/r_w_12.webp",
    rarity: "Epic",
  },
  {
    name: "Dual Daggers",
    image: "/home/weapon/w_15.webp",
    radar: "/home/weaponRadar/r_w_15.webp",
    rarity: "Epic",
  },
  {
    name: "Staff of Protection",
    image: "/home/weapon/w_16.webp",
    radar: "/home/weaponRadar/r_w_16.webp",
    rarity: "Epic",
  },
  {
    name: "War Axe",
    image: "/home/weapon/w_17.webp",
    radar: "/home/weaponRadar/r_w_17.webp",
    rarity: "Epic",
  },
  {
    name: "Crossbow",
    image: "/home/weapon/w_18.webp",
    radar: "/home/weaponRadar/r_w_18.webp",
    rarity: "Epic",
  },
  {
    name: "MJOLNIR",
    image: "/home/weapon/w_19.webp",
    radar: "/home/weaponRadar/r_w_19.webp",
    rarity: "Legendary",
  },
  {
    name: "Kusanagi",
    image: "/home/weapon/w_20.webp",
    radar: "/home/weaponRadar/r_w_20.webp",
    rarity: "Legendary",
  },
  {
    name: "Ruyi Jingu Bang",
    image: "/home/weapon/w_21.webp",
    radar: "/home/weaponRadar/r_w_21.webp",
    rarity: "Legendary",
  },
];

export default function Weapons() {
  const { isXs } = useBreakpoints();

  const [active, setActive] = useState(1);

  return (
    <div
      className={cn(
        "flex h-screen flex-col items-center justify-center",
        active <= 8 && `bg-cyan-100`,
        active > 8 && active <= 12 && `bg-purple-100`,
        active > 12 && active <= 15 && `bg-amber-100`,
        // "md:min-h-[500px]",
        // active === 1 && `bg-[#A3CE5C]`,
        // active === 2 && `bg-[#6D939A]`,
        // active === 3 && `bg-[#6B627A]`,
      )}
    >
      <div className="text-white">
        <h1
          className={cn(
            "text-secondary-outline w-full p-10 text-center text-5xl font-bold",
            "animate-once intersect:animate-fade-up",
          )}
        >
          Weapons
        </h1>
      </div>

      <div
        className={cn(
          "container flex flex-col items-center justify-center gap-4",
          "md:flex-row",
        )}
      >
        <div
          className={cn(
            "flex flex-col items-center justify-center overflow-hidden text-center text-primary",
            "md:w-1/3",
          )}
        >
          {weapons.map((weapon, index) => {
            return (
              <div
                key={`radar_${weapon.name}`}
                className={cn(
                  "gap-4",
                  `${active - 1 === index ? "flex flex-col items-center justify-center" : "hidden"}`,
                )}
              >
                <h2 className="text-3xl font-bold text-secondary">
                  {weapon.name}
                </h2>

                <Image
                  src={weapon.radar}
                  width={300}
                  height={300}
                  alt={`Stage ${index + 1}`}
                  className="animate-spin"
                />
              </div>
            );
          })}
        </div>

        <div className={cn("block", "md:hidden")}>
          <Carousel
            className="w-full max-w-xs"
            opts={{
              align: "center",
            }}
          >
            <CarouselContent className="-ml-1 flex-row">
              {weapons.map((weapon, index) => {
                return (
                  <CarouselItem key={index} className="basis-2/2 pl-1">
                    <div className="p-1 py-4">
                      <div
                        key={weapon.name}
                        className={cn(
                          "flex min-w-32 cursor-pointer flex-col items-center rounded-xl border",
                          // "md:basis-1/4",
                          // "lg:basis-1/6",
                          index <= 7 &&
                            `border-cyan-500 bg-gradient-to-t from-cyan-500 to-60%`,
                          index > 7 &&
                            index <= 11 &&
                            `border-purple-500 bg-gradient-to-t from-purple-500 to-60%`,
                          index > 11 &&
                            index <= 15 &&
                            `border-amber-500 bg-gradient-to-t from-amber-500 to-60%`,
                          index + 1 === active &&
                            `animate-jump-in border-4 border-secondary animate-once`,
                        )}
                        onClick={() => {
                          setActive(index + 1);
                        }}
                      >
                        <p
                          className={cn(
                            "w-full rounded-t-lg p-1 text-center text-xs font-bold text-white",
                            // "md:text-sm",
                            index <= 7 && `bg-cyan-500`,
                            index > 7 && index <= 11 && `bg-purple-500`,
                            index > 11 && index <= 15 && `bg-amber-500`,
                          )}
                        >
                          {weapon.name}
                        </p>

                        <Image
                          src={weapon.image}
                          width={64}
                          height={64}
                          alt={weapon.name}
                          className="m-4"
                        />
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious
              className="ml-6"
              onClick={() => {
                setActive(active - 1);
              }}
            />

            <CarouselNext
              className="mr-6"
              onClick={() => {
                setActive(active + 1);
              }}
            />
          </Carousel>
        </div>

        <div
          className={cn(
            "hidden w-full flex-row flex-nowrap justify-evenly gap-4 overflow-x-scroll pb-2",
            "md:flex md:w-2/3 md:flex-wrap md:justify-start md:overflow-x-hidden",
          )}
        >
          {weapons.map((weapon, index) => {
            return (
              <div
                key={weapon.name}
                className={cn(
                  "flex min-w-32 cursor-pointer flex-col items-center rounded-xl border",
                  // "md:basis-1/4",
                  // "lg:basis-1/6",
                  index <= 7 &&
                    `border-cyan-500 bg-gradient-to-t from-cyan-500 to-60%`,
                  index > 7 &&
                    index <= 11 &&
                    `border-purple-500 bg-gradient-to-t from-purple-500 to-60%`,
                  index > 11 &&
                    index <= 15 &&
                    `border-amber-500 bg-gradient-to-t from-amber-500 to-60%`,
                  index + 1 === active &&
                    `animate-jump-in border-4 border-secondary animate-once`,
                )}
                onClick={() => {
                  setActive(index + 1);
                }}
              >
                <p
                  className={cn(
                    "w-full rounded-t-lg p-1 text-center text-xs font-bold text-white",
                    // "md:text-sm",
                    index <= 7 && `bg-cyan-500`,
                    index > 7 && index <= 11 && `bg-purple-500`,
                    index > 11 && index <= 15 && `bg-amber-500`,
                  )}
                >
                  {weapon.name}
                </p>

                <Image
                  src={weapon.image}
                  width={64}
                  height={64}
                  alt={weapon.name}
                  className="m-4"
                />
              </div>

              // </CarouselItem>
            );
          })}
        </div>
      </div>
    </div>
  );
}
