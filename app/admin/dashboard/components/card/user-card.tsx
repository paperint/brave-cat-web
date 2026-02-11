import {
  URL_TOTAL_GUEST,
  URL_TOTAL_GUEST_ANDROID,
  URL_TOTAL_GUEST_IOS,
  URL_TOTAL_GUEST_WEB,
  URL_TOTAL_USER,
  URL_TOTAL_USER_ANDROID,
} from "@/constant/url";
import { Apple, Laptop, Smartphone, UserRound } from "lucide-react";
import DisplayCard from "./display-card";

type Props = {};

type CardDataProp = {
  title: string;
  value: number;
  change: number;
  icon: React.ReactNode;
  className: string;
};

const UserCard = (props: Props) => {
  const userCard = [
    {
      title: "ผู้เล่นทั้งหมด",
      url: URL_TOTAL_USER,
      icon: <UserRound className="h-full w-full text-white" />,
      className: "col-span-6",
    },
    {
      title: "ผู้เล่น Android",
      url: URL_TOTAL_USER_ANDROID,
      icon: <Smartphone className="h-full w-full text-white" />,
      className: "col-span-6",
    },
    // {
    //   title: 'ผู้เล่น iOS ',
    //   url: URL_TOTAL_USER_IOS,
    //   icon: <Apple className="w-full h-full text-white" />,
    //   className: 'col-span-3',
    // },

    // {
    //   title: 'ผู้เล่น Web',
    //   url: URL_TOTAL_USER_WEB,
    //   icon: <Laptop className="w-full h-full text-white" />,
    //   className: 'col-span-3',
    // },
    {
      title: "ผู้เล่น Guest ทั้งหมด",
      url: URL_TOTAL_GUEST,
      icon: <UserRound className="h-full w-full text-white" />,
      className: "col-span-3",
    },
    {
      title: "ผู้เล่น Guest  Android",
      url: URL_TOTAL_GUEST_ANDROID,
      icon: <Smartphone className="h-full w-full text-white" />,
      className: "col-span-3",
    },
    {
      title: "ผู้เล่น Guest  iOS",
      url: URL_TOTAL_GUEST_IOS,
      icon: <Apple className="h-full w-full text-white" />,
      className: "col-span-3",
    },
    {
      title: "ผู้เล่น Guest  Web",
      url: URL_TOTAL_GUEST_WEB,
      icon: <Laptop className="h-full w-full text-white" />,
      className: "col-span-3",
    },
  ];

  return (
    <div className="grid w-full grid-cols-12 gap-4">
      {userCard.map((uc, index) => (
        <DisplayCard
          key={index}
          title={uc.title}
          url={uc.url}
          icon={uc.icon}
          className={uc.className}
        />
      ))}
    </div>
  );
};

export default UserCard;
