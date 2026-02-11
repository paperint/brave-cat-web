"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { URL_LEADERBOARD } from "@/constant/url";
import { request } from "@/lib/request";
import { useEffect, useState } from "react";
import { animated, useTransition } from "react-spring";
import BoardItem from "./board-item";

export interface DataItem {
  isOwner?: boolean;
  displayName: string;
  id: string;
  point: number;
}

export default function Leaderboard({
  point,
  name,
  end,
}: {
  point: number;
  name: string;
  end: boolean;
}) {
  const [data, setData] = useState<DataItem[]>([]);
  const rowHeight = 38;

  const transitions = useTransition(
    data.map((data, i) => ({ ...data, y: i * rowHeight })),
    {
      keys: (d: DataItem) => d.id,
      from: { position: "absolute", opacity: 0 },
      leave: { height: 0, opacity: 0 },
      enter: ({ y }: { y: number }) => ({ y, opacity: 1 }),
      update: ({ y }: { y: number }) => ({ y }),
    },
  );

  const shuffleItems = () => {
    setData((prevItems) => {
      let shuffledItems = [...prevItems];
      shuffledItems.sort((a, b) => {
        if (a.point > b.point) {
          return -1;
        }
        if (a.point < b.point) {
          return 1;
        }
        return 0;
      });

      return shuffledItems;
    });
  };

  const requestLeaderboard = async () => {
    const res = await request(URL_LEADERBOARD);

    if (res?.success) {
      setData([
        ...res.data,
        {
          isOwner: true,
          displayName: name.toUpperCase(),
          point: point,
          id: "new-record",
        },
      ]);
    }
  };

  useEffect(() => {
    requestLeaderboard();
  }, []);

  useEffect(() => {
    if (end) {
      requestLeaderboard();
    } else {
      let newData = data.map((d) => {
        if (d.isOwner) {
          return { ...d, point: point, displayName: name.toUpperCase() };
        }
        return d;
      });

      setData([...newData]);
      // // }

      setTimeout(() => {
        shuffleItems();
      }, 1000);
    }
  }, [end, point, name]);

  return (
    <ScrollArea className="h-[430px] overflow-auto rounded-md">
      {/* <div className="grid gap-2 py-2"> */}
      {/* {leaderboard.map((user, index) => { */}
      {transitions((styles, item, _, index) => (
        <animated.div
          key={item.displayName}
          className="w-full"
          // @ts-ignore
          style={{
            // @ts-ignore
            transform: styles.y.to((y: number) => `translate3d(0,${y}px,0)`),
            ...styles,
          }}
        >
          <div className="cell">
            <div className="details px-4">
              {/* {item.name} */}
              <BoardItem
                no={index + 1}
                point={item.point}
                name={item.displayName}
                isOwner={item.isOwner}
              />
            </div>
          </div>
        </animated.div>
      ))}
      {/* </div> */}
    </ScrollArea>
  );
}
