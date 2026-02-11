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

import { useEffect, useState } from "react";
import { Observer } from "tailwindcss-intersect";

const stages = [
  {
    title: "Stage 1",
    image: "/home/world/screen_forest.webp",
    bg: "/home/world/bg_forest.webp",
  },
  {
    title: "Stage 2",
    image: "/home/world/screen_gaveyard.webp",
    bg: "/home/world/bg_gaveyard.webp",
  },
  {
    title: "Stage 3",
    image: "/home/world/screen_ragon_castle.webp",
    bg: "/home/world/bg_ragon_castle.webp",
  },
];

export default function World() {
  const { isXs } = useBreakpoints();

  const [active, setActive] = useState(1);

  useEffect(() => {
    Observer.start();
  }, []);

  return (
    <div
      className={cn(
        "flex h-screen min-h-[900px] flex-col items-center justify-center",
        "md:min-h-[500px]",
        active === 1 && `bg-[#A3CE5C]`,
        active === 2 && `bg-[#6D939A]`,
        active === 3 && `bg-[#6B627A]`,
      )}
      style={{
        opacity: 10,
        backgroundImage:
          active === 1
            ? `url(${stages[0].bg})`
            : active === 2
              ? `url(${stages[1].bg})`
              : `url(${stages[2].bg})`,
      }}
    >
      <div
        className={cn("container flex flex-row items-center justify-center")}
      >
        <div
          className={cn("flex flex-col items-center justify-center", "w-1/4")}
        >
          <Carousel
            opts={{
              align: "center",
            }}
            orientation="vertical"
            // plugins={[Autoplay({ delay: 4000 })]}
            className={cn("my-10 max-w-[56px]", "md:max-w-[280px]")}
          >
            <CarouselContent
              className={cn(
                "-mt-1 h-[100px] w-[56px]",
                "md:h-[400px] md:w-[225px]",
              )}
            >
              {stages.map((stage, index) => {
                return (
                  <CarouselItem key={index} className="pt-1 md:basis-1/2">
                    <div className="p-1">
                      <Image
                        src={stage.image}
                        width={isXs ? 56 : 280}
                        height={isXs ? 100 : 498}
                        alt={`Stage ${index + 1}`}
                      />
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious
              className="h-14 w-14"
              onClick={() => {
                setActive(active - 1);
              }}
            />

            <CarouselNext
              className="h-14 w-14"
              onClick={() => {
                setActive(active + 1);
              }}
            />
          </Carousel>
        </div>
        <div className={cn("w-3/4 text-center font-bold text-white")}>
          <div className="text-white">
            <h1
              className={cn(
                "text-primary-outline py-10 text-center text-5xl font-bold",
                "animate-once intersect:animate-fade-up",
              )}
            >
              World & Monster
            </h1>
          </div>
          <div
            className={cn(
              "flex flex-col",
              `${active === 1 ? "block" : "hidden"}`,
            )}
          >
            <h2
              className={cn(
                "text-secondary-outline text-start text-4xl font-bold",
                "animate-once intersect:animate-fade-up",
              )}
            >
              FOREST
            </h2>
            <div
              className={cn(
                "flex flex-col flex-wrap items-center justify-center",
                "md:flex-row md:items-end md:justify-between",
              )}
            >
              <div
                className={cn(
                  "flex flex-col",
                  "animate-once intersect:animate-fade-left",
                )}
              >
                <Image
                  src={"/home/monster/m1_slime.webp"}
                  alt={"Slime"}
                  width={isXs ? 64 : 100}
                  height={isXs ? 64 : 100}
                />
                <p>Slime</p>
              </div>
              <div
                className={cn(
                  "flex flex-col",
                  "animate-delay-[500ms] animate-once intersect:animate-fade-left",
                )}
              >
                <Image
                  src={"/home/monster/m1_goblin.webp"}
                  alt={"Goblin"}
                  width={isXs ? 100 : 150}
                  height={isXs ? 100 : 150}
                />
                <p>Goblin </p>
              </div>
              <div
                className={cn(
                  "flex flex-col",
                  "animate-delay-[1000ms] animate-once intersect:animate-fade-left",
                )}
              >
                <Image
                  src={"/home/monster/m1_giant_insect.webp"}
                  alt={"Giant Insect"}
                  width={isXs ? 120 : 200}
                  height={isXs ? 120 : 200}
                />
                <p>Giant Insect </p>
              </div>
              <div
                className={cn(
                  "flex flex-col",
                  "animate-delay-[1500ms] intersect:animate-fade-right",
                )}
              >
                <Image
                  src={"/home/monster/b1_fenrir.webp"}
                  alt={"Fenrir"}
                  width={isXs ? 200 : 300}
                  height={isXs ? 200 : 300}
                />
                <p>Fenrir </p>
              </div>
            </div>
          </div>
          <div className={cn(`${active === 2 ? "block" : "hidden"}`)}>
            <h2
              className={cn(
                "text-secondary-outline text-start text-4xl font-bold",
                "animate-once intersect:animate-fade-up",
              )}
            >
              GAVEYARD
            </h2>
            <div
              className={cn(
                "flex flex-col flex-wrap items-center justify-center",
                "md:flex-row md:items-end md:justify-between",
              )}
            >
              <div
                className={cn(
                  "flex flex-col",
                  "animate-once intersect:animate-fade-left",
                )}
              >
                <Image
                  src={"/home/monster/m2_dark_slime.webp"}
                  alt={"Dark Slime"}
                  width={isXs ? 64 : 100}
                  height={isXs ? 64 : 100}
                />
                <p>Dark Slime </p>
              </div>

              <div
                className={cn(
                  "flex flex-col",
                  "animate-delay-[500ms] animate-once intersect:animate-fade-left",
                )}
              >
                <Image
                  src={"/home/monster/m2_ghost.webp"}
                  alt={"Ghost"}
                  width={isXs ? 100 : 150}
                  height={isXs ? 100 : 150}
                />
                <p>Ghost </p>
              </div>

              <div
                className={cn(
                  "flex flex-col",
                  "animate-delay-[1000ms] animate-once intersect:animate-fade-left",
                )}
              >
                <Image
                  src={"/home/monster/m2_skeleton_warrior.webp"}
                  alt={"Skeleton Warrior"}
                  width={isXs ? 120 : 200}
                  height={isXs ? 120 : 200}
                />
                <p>Skeleton Warrior </p>
              </div>

              <div
                className={cn(
                  "flex flex-col",
                  "animate-delay-[1500ms] intersect:animate-fade-right",
                )}
              >
                <Image
                  src={"/home/monster/b2_vampire.webp"}
                  alt={"Vampire"}
                  width={isXs ? 200 : 300}
                  height={isXs ? 200 : 300}
                />
                <p>Vampire </p>
              </div>
            </div>
          </div>
          <div className={cn(`${active === 3 ? "block" : "hidden"}`)}>
            <h2
              className={cn(
                "text-secondary-outline text-start text-4xl font-bold",
                "animate-once intersect:animate-fade-up",
              )}
            >
              DRAGON CASTLE
            </h2>
            <div
              className={cn(
                "flex flex-col flex-wrap items-center justify-center",
                "md:flex-row md:items-end md:justify-between",
              )}
            >
              <div
                className={cn(
                  "flex flex-col",
                  "animate-once intersect:animate-fade-left",
                )}
              >
                <Image
                  src={"/home/monster/m3_flame_slime.webp"}
                  alt={"Flame Slime"}
                  width={isXs ? 64 : 100}
                  height={isXs ? 64 : 100}
                />
                <p>Flame Slime </p>
              </div>

              <div
                className={cn(
                  "flex flex-col",
                  "animate-delay-[500ms] animate-once intersect:animate-fade-left",
                )}
              >
                <Image
                  src={"/home/monster/m3_lizard_man.webp"}
                  alt={"Lizard Man"}
                  width={isXs ? 100 : 150}
                  height={isXs ? 100 : 150}
                />
                <p>Lizard Man </p>
              </div>

              <div
                className={cn(
                  "flex flex-col",
                  "animate-delay-[1000ms] animate-once intersect:animate-fade-left",
                )}
              >
                <Image
                  src={"/home/monster/m3_mini_dino.webp"}
                  alt={"Mini Dino"}
                  width={isXs ? 120 : 200}
                  height={isXs ? 120 : 200}
                />
                <p>Mini Dino </p>
              </div>

              <div
                className={cn(
                  "flex flex-col",
                  "animate-delay-[1500ms] intersect:animate-fade-right",
                )}
              >
                <Image
                  src={"/home/monster/b3_crimson_dragon.webp"}
                  alt={"Crimson Dragon"}
                  width={isXs ? 200 : 300}
                  height={isXs ? 200 : 300}
                />
                <p>Crimson Dragon </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
