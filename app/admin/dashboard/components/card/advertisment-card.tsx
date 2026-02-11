import { URL_TOTAL_CLOSE, URL_TOTAL_FINISH, URL_TOTAL_SKIP, URL_TOTAL_VIEWS } from '@/constant/url';
import { Eye, SkipForward, Tv, X } from 'lucide-react';
import DisplayCard from './display-card';

type Props = {};

const AdvertisementCard = (props: Props) => {
  const adsCard = [
    {
      title: 'ยอดวิวทั้งหมด',
      url: URL_TOTAL_VIEWS,
      icon: <Eye className="w-full h-full text-white" />,
      className: 'col-span-3',
    },
    {
      title: 'ดูจนจบ',
      url: URL_TOTAL_FINISH,
      icon: <Tv className="w-full h-full text-white" />,
      className: 'col-span-3',
    },
    {
      title: 'กดข้าม',
      url: URL_TOTAL_SKIP,
      icon: <SkipForward className="w-full h-full text-white" />,
      className: 'col-span-3',
    },
    {
      title: 'ดูไม่จบ',
      url: URL_TOTAL_CLOSE,
      icon: <X className="w-full h-full text-white" />,
      className: 'col-span-3',
    },
  ];
  return (
    <div className="grid grid-cols-12 gap-4 w-full">
      {adsCard.map((uc, index) => (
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

export default AdvertisementCard;
