import { Card } from '@/components/ui/card';
import { toNumberFormat } from '@/lib/number';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp } from 'lucide-react';

type Props = {
  title: string;
  value: number;
  change: number;
  icon: React.ReactNode;
  className?: string;
};

const DashboardCard = (props: Props) => {
  const { title, value, change, icon, className } = props;
  return (
    <Card className={cn('relative w-full', className)}>
      <div className="flex flex-col items-start justify-start h-full p-6 gap-4">
        <p className="text-md font-bold">{title}</p>
        <h4 className="font-bold text-3xl">{toNumberFormat(value)}</h4>
        <div className="inline-flex gap-2 items-center">
          {change === 0 && <p className="">{change}%</p>}
          {change < 0 && (
            <p className="text-red-500 inline-flex items-end h-full">
              {change}% <ArrowDown className="w-5 h-5 pb-1" />
            </p>
          )}
          {change > 0 && (
            <p className="text-green-500 inline-flex items-end h-full">
              +{change}% <ArrowUp className="w-5 h-5 pb-1" />
            </p>
          )}
          <p className="text-xs text-slate-400">จากเดือนที่แล้ว</p>
        </div>
      </div>
      <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center p-4 absolute top-5 right-5">
        {/* <UserRound className="w-full h-full text-white" /> */}
        {icon}
      </div>
    </Card>
  );
};

export default DashboardCard;
