'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { URL_PURCHASE, URL_PURCHASE_INQUERY } from '@/constant/url';
import { request } from '@/lib/request';

import { AdminPagination, PaginationData } from '../components/pagination';
import { PurchaseSearchForm } from './components/purchase-search-form';
import { PurchaseTable } from './components/purchase-table';

export type Purchase = {
  id: string;
  name: string;
  description: string;
  packId: string;
  device: string;
  userId: string;
  email: string;
  packName: string;
  price: number;
  createdAt: string;
  updatedAt: string;
};

export type PackId = {
  value: string;
  label: string;
};

export type PurchaseFilterData = {
  email: string;
  packId: string;
};

const initialFormValues: PurchaseFilterData = {
  email: '',
  packId: '',
};
const initialPaginationData: PaginationData = {
  page: 1,
  perPage: 10,
  total: 0,
  totalPages: 0,
};

export default function Purchase() {
  const { data: session, status } = useSession();

  const [purchaseLists, setPurchaseLists] = useState([]);
  const [page, setPage] = useState(1);

  const [formValues, setFormValues] = useState(initialFormValues);
  const [packId, setPackId] = useState<PackId[]>([]);
  const [paginationValues, setPaginationValues] = useState<PaginationData>(initialPaginationData);

  const router = useRouter();

  const requestPurchase = async (reqData: PurchaseFilterData) => {
    const resData = await request(URL_PURCHASE, {
      ...reqData,
      page: page,
      perPage: 10,
    });

    if (resData?.success) {
      setPurchaseLists(resData.data);
      setPaginationValues(resData.pagination);
    } else {
      setPaginationValues(initialPaginationData);
    }
  };

  const requestPurchaseInquery = async () => {
    const resData = await request(URL_PURCHASE_INQUERY);
    if (resData?.success) {
      const newPackId = [{ value: 'ALL', label: 'All Package' }, ...resData?.data];
      setPackId(newPackId);
    }
  };

  const handleFormSubmit = async (values: PurchaseFilterData) => {
    setFormValues(values);
    setPage(1);
  };

  const handlePageChange = (pages: number) => {
    setPage(pages);
  };

  const handleActionClick = async (actionName: string, data: string) => {};

  useEffect(() => {
    if (status === 'authenticated' && session.user) {
      requestPurchaseInquery();
      requestPurchase(initialFormValues);
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, []);

  useEffect(() => {
    requestPurchase(formValues);
  }, [formValues, page]);

  return (
    <div className=" flex flex-col gap-2">
      {status === 'authenticated' && session.user && (
        <>
          <br />

          <h1 className=" font-bold text-xl"> Purchase </h1>

          <h2 className="flex justify-between gap-2">
            <PurchaseSearchForm packData={packId} onFormSubmit={handleFormSubmit} />
            {/* <PurchaseDialog /> */}
          </h2>
          <PurchaseTable data={purchaseLists} onActionClick={handleActionClick} />

          <AdminPagination pagination={paginationValues} onPageChange={handlePageChange} />
        </>
      )}
    </div>
  );
}
