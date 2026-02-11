import {
  URL_TOTAL_CODE,
  URL_TOTAL_CODE_EXPIRED,
  URL_TOTAL_CODE_USED,
  URL_TOTAL_PURCHASE,
} from '@/constant/url';
import { Coins, Ticket, TicketCheck, TicketX } from 'lucide-react';
import DisplayCard from './display-card';

type Props = {};

const RedeemCardDashboard = (props: Props) => {
  const redeemCard = [
    {
      title: 'การซื้อของทั้งหมด',
      url: URL_TOTAL_PURCHASE,
      icon: <Coins className="w-full h-full text-white" />,
      className: 'col-span-3',
    },
    {
      title: 'โค้ดทั้งหมด',
      url: URL_TOTAL_CODE,
      icon: <Ticket className="w-full h-full text-white" />,
      className: 'col-span-3',
    },
    {
      title: 'โค้ดที่ใช้',
      url: URL_TOTAL_CODE_USED,
      icon: <TicketCheck className="w-full h-full text-white" />,
      className: 'col-span-3',
    },
    {
      title: 'โค้ดที่หมดอายุ',
      url: URL_TOTAL_CODE_EXPIRED,
      icon: <TicketX className="w-full h-full text-white" />,
      className: 'col-span-3',
    },
  ];
  return (
    <div className="grid grid-cols-12 gap-4 w-full">
      {redeemCard.map((uc, index) => (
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

export default RedeemCardDashboard;
