import dynamic from "next/dynamic";

// const AdvertisementDashboard = dynamic(
//   () => import("./advertisment-dashboard"),
// );
const UserDashboard = dynamic(() => import("./user-dashboard"));
const RedeemDashboard = dynamic(() => import("./redeem-dashboard"));

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Props = {};

const tabsList = [
  { label: "Users", value: "user", components: <UserDashboard /> },
  {
    label: "Purchase & Redeem Code",
    value: "purchase",
    components: <RedeemDashboard />,
  },
  // { label: 'Advertisements', value: 'advertisement', components: <AdvertisementDashboard /> },
];

const DashboardSection = (props: Props) => {
  return (
    <section className="w-full">
      <Tabs defaultValue="user" className="">
        <TabsList className="mx-auto grid w-fit grid-cols-2 rounded-xl">
          {tabsList.map((tab, index) => (
            <TabsTrigger key={index} value={tab.value} className="rounded-xl">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabsList.map((tab, index) => (
          <TabsContent key={index} value={tab.value}>
            {tab.components}
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
};

export default DashboardSection;
