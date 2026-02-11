"use client";

import { notFound } from "next/navigation";
import { PaginationData } from "../components/pagination";

export type Ads = {
  id: string;
  url: string;
  name: string;
  description: string;
  time: number;
  link: string;
  owner: string;
  startAt: string;
  expiredAt: string;
  views: number;
  createdAt: string;
  updatedAt: string;
};

export type AdsFilterData = {
  ads: string;
  status: string;
};

const initialFormValues: AdsFilterData = {
  ads: "",
  status: "ALL",
};
const initialPaginationData: PaginationData = {
  page: 1,
  perPage: 10,
  total: 0,
  totalPages: 0,
};

export default function Ads() {
  return notFound();
  // const { data: session, status } = useSession();

  // const [ads, setAds] = useState([]);
  // const [page, setPage] = useState(1);
  // const [open, setOpen] = useState<boolean>(false);
  // const [formValues, setFormValues] = useState(initialFormValues);
  // const [paginationValues, setPaginationValues] = useState<PaginationData>(
  //   initialPaginationData,
  // );

  // const router = useRouter();

  // const requestAds = async (reqData: AdsFilterData) => {
  //   const resData = await request(URL_ADS, {
  //     ...reqData,
  //     page: page,
  //     perPage: 10,
  //   });

  //   if (resData.success) {
  //     setAds(resData.data);
  //     setPaginationValues(resData.pagination);
  //   } else {
  //     setPaginationValues(initialPaginationData);
  //   }
  // };

  // const handleFormSubmit = async (values: AdsFilterData) => {
  //   setFormValues(values);
  //   setPage(1);
  // };

  // const handlePageChange = (pages: number) => {
  //   setPage(pages);
  // };

  // useEffect(() => {
  //   if (status === "authenticated" && session.user) {
  //     requestAds(initialFormValues);
  //   } else if (status === "unauthenticated") {
  //     router.push("/login");
  //   }
  // }, []);

  // useEffect(() => {
  //   if (status === "authenticated" && session.user) {
  //     requestAds(formValues);
  //   } else if (status === "unauthenticated") {
  //     router.push("/login");
  //   }
  // }, [formValues, page]);

  // return (
  //   <div className="flex flex-col gap-2">
  //     {status === "authenticated" && session.user && (
  //       <>
  //         <br />

  //         <h1 className="text-xl font-bold"> Advertisements</h1>
  //         <h2 className="flex justify-between gap-2">
  //           <AdsForm onFormSubmit={handleFormSubmit} />
  //           {/* <CreateAds /> */}
  //           <Button variant={"outline"} onClick={() => setOpen(true)}>
  //             Create
  //           </Button>
  //         </h2>
  //         <AdsTable ads={ads} />
  //         {open && (
  //           <AdsDialog
  //             updated={false}
  //             open={open}
  //             setIsOpen={setOpen}
  //             variant="outline"
  //           />
  //         )}
  //         <AdminPagination
  //           pagination={paginationValues}
  //           onPageChange={handlePageChange}
  //           className="px-2"
  //         />
  //       </>
  //     )}
  //   </div>
  // );
}
