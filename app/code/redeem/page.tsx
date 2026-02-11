import RedeemCard from './components/redeem-card';
import RedeemNavbar from './components/redeem-navbar';

type Props = {};

const RedeemSection = (props: Props) => {
  return (
    <section>
      <RedeemNavbar />
      <div
        className="w-full container flex flex-col items-center justify-center"
        style={{ minHeight: 'calc(100dvh - 56px)' }}
      >
        <RedeemCard />
      </div>
    </section>
  );
};

export default RedeemSection;
