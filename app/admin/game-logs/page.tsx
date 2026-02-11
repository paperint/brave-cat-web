'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

import { URL_GAME_CLEAR_STAGE, URL_GAME_TRANS } from '@/constant/url';
import { request } from '@/lib/request';

import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Paintbrush } from 'lucide-react';
import { AdminPagination, PaginationData } from '../components/pagination';
import { GameTransSearchForm } from './components/game-trans-search-form';
import { GameTransTable } from './components/game-trans-table';

export type GameTrans = {
  id: string;
  status: string;
  time: number;
  device: string;
  createdAt: string;
  updatedAt: string;
};

export type GameTransFilterData = {
  status: string;
};

const initialFormValues: GameTransFilterData = {
  status: 'ALL',
};
const initialPaginationData: PaginationData = {
  page: 1,
  perPage: 10,
  total: 0,
  totalPages: 0,
};

export default function GameTrans() {
  const { data: session, status } = useSession();

  const [transLists, setTransLists] = useState([]);
  const [page, setPage] = useState(1);

  const [formValues, setFormValues] = useState(initialFormValues);
  const [paginationValues, setPaginationValues] = useState<PaginationData>(initialPaginationData);

  const router = useRouter();

  const requestGameTrans = async (reqData: GameTransFilterData) => {
    const resData = await request(URL_GAME_TRANS, {
      ...reqData,
      page: page,
      perPage: 10,
    });

    if (resData?.success) {
      setTransLists(resData.data);
      setPaginationValues(resData.pagination);
    } else {
      setPaginationValues(initialPaginationData);
    }
  };

  const requestGameClearTrans = async () => {
    const resData = await request(URL_GAME_CLEAR_STAGE);
    if (resData?.success) {
      toast({
        title: resData.message,
      });
    }
  };

  const handleFormSubmit = async (values: GameTransFilterData) => {
    setFormValues(values);
    setPage(1);
  };

  const handlePageChange = (pages: number) => {
    setPage(pages);
  };

  const handleActionClick = async (actionName: string, data: string) => {};

  useEffect(() => {
    if (status === 'authenticated' && session.user) {
      requestGameTrans(initialFormValues);
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, []);

  useEffect(() => {
    requestGameTrans(formValues);
  }, [formValues, page]);

  return (
    <div className=" flex flex-col gap-2">
      {status === 'authenticated' && session.user && (
        <>
          <br />

          <h1 className=" font-bold text-xl"> Game Logs</h1>

          <div className="flex justify-between gap-2">
            <GameTransSearchForm onFormSubmit={handleFormSubmit} />

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={'outline'}
                    className=" gap-2"
                    onClick={async () => {
                      await requestGameClearTrans();
                      await requestGameTrans(formValues);
                    }}
                  >
                    <Paintbrush /> Clean Logs
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p> Clean outstanding logs</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <GameTransTable data={transLists} onActionClick={handleActionClick} />

          <AdminPagination pagination={paginationValues} onPageChange={handlePageChange} />
        </>
      )}
    </div>
  );
}
