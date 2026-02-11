"use client";

import { Observer } from "tailwindcss-intersect";

import { cn } from "@/lib/utils";
import { useEffect } from "react";

export default function Story() {
  // const { isXs } = useBreakpoints();

  useEffect(() => {
    Observer.start();
  }, []);

  return (
    <div
      className={cn(
        "flex h-screen min-h-[900px] flex-row items-center justify-center bg-cover bg-center bg-no-repeat",
        // 'md:h-[600px]'
      )}
      style={{
        backgroundImage: `url('/home/cover_02.webp')`,
      }}
    >
      <div className="container">
        <div
          className={cn(
            "relative min-h-[800px] w-full",
            "md:min-h-[400px]",
            "lg:min-h-[300px]",
          )}
        >
          <div className="absolute z-10 h-full w-full rounded-3xl border-2 bg-slate-100 opacity-90">
            <div className="absolute z-20 flex h-full flex-col items-center justify-center p-6">
              <div className="text-primary">
                <h2 className={cn("text-secondary-outline text-5xl font-bold")}>
                  Story
                </h2>
              </div>
              <br />
              <p
                className={
                  "intersect:animate-fade-up animate-once animate-delay-[500ms]"
                }
              >
                In the deep forest, there is a small village of cats called
                “Brave Village”. In this village, there are cats performing
                various roles, from laborers to warriors, all working together
                to protect the village from monsters that may attack at any
                time. But one day, there was an announcement from the King Lion,
                "Anyone who can help rescue the princess stolen by the dragon
                will receive a special reward from the king."
              </p>
              <br />
              <p className="intersect:animate-fade-up animate-once animate-delay-[1000ms]">
                Cat dream of being an adventurer all the time. Although friends
                may say that cats cannot travel far like other wild animals, Cat
                doesn't believe that. With bravery and determination, she wants
                to prove that she can. Cat decides to embark on a journey to the
                royal palace to accept the mission from the king. And before
                having only that mission, Cat encounters unexpected situations.
                If you want to know more about Cat's story, don't forget to stay
                tuned to find out!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
