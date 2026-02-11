'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { toast } from '@/components/ui/use-toast';
import { URL_CODE, URL_EXPIRED_CODE } from '@/constant/url';
import { request } from '@/lib/request';

import { AdminPagination, PaginationData } from '../components/pagination';
import { CodeDialog } from './components/code-dialog';
import { CodeSearchForm } from './components/code-search-form';
import { CodeTable } from './components/code-table';

export type Code = {
  id: string;
  code: string;
  expiredAt: string;
  email: string | null;
  createdAt: string;
  usedAt: string;
};

export type CodeFilterData = {
  code: string;
  status: string;
};

const initialFormValues: CodeFilterData = {
  code: '',
  status: 'ALL',
};
const initialPaginationData: PaginationData = {
  page: 1,
  perPage: 10,
  total: 0,
  totalPages: 0,
};

export default function Code() {
  const { data: session, status } = useSession();

  const [codes, setCodes] = useState([]);
  const [page, setPage] = useState(1);

  const [formValues, setFormValues] = useState(initialFormValues);
  const [paginationValues, setPaginationValues] = useState<PaginationData>(initialPaginationData);

  const router = useRouter();

  const requestCodes = async (reqData: CodeFilterData) => {
    const resData = await request(URL_CODE, {
      ...reqData,
      page: page,
      perPage: 10,
    });

    if (resData?.success) {
      setCodes(resData.data);
      setPaginationValues(resData.pagination);
    } else {
      setPaginationValues(initialPaginationData);
    }
  };

  const handleFormSubmit = async (values: CodeFilterData) => {
    setFormValues(values);
    setPage(1);
  };

  const handlePageChange = (pages: number) => {
    setPage(pages);
  };

  const handleActionClick = async (actionName: string, data: string) => {
    if (actionName == 'EXPIRE') {
      const res = await request(URL_EXPIRED_CODE, { code: data });

      if (res?.success) {
        toast({
          title: res?.message,
        });
      }
    }
    requestCodes(formValues);
  };

  useEffect(() => {
    if (status === 'authenticated' && session.user) {
      requestCodes(initialFormValues);
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, []);

  useEffect(() => {
    requestCodes(formValues);
  }, [formValues, page]);

  return (
    <div className=" flex flex-col gap-2">
      {status === 'authenticated' && session.user && (
        <>
          <br />

          <h1 className=" font-bold text-xl"> Code </h1>
          <h2 className="flex justify-between gap-2">
            <CodeSearchForm onFormSubmit={handleFormSubmit} />
            <CodeDialog />
          </h2>
          <CodeTable data={codes} onActionClick={handleActionClick} />

          <AdminPagination pagination={paginationValues} onPageChange={handlePageChange} />
        </>
      )}
    </div>
  );
}
