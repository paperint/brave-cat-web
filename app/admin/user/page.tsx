'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/components/ui/use-toast';
import {
  URL_USERS_GOOGLE,
  URL_USERS_GUEST,
  URL_USERS_UPDATE_GOOGLE,
  URL_USERS_UPDATE_GUEST,
} from '@/constant/url';
import { request } from '@/lib/request';
import { AdminPagination, PaginationData } from '../components/pagination';
import { GoogleUserSearchForm } from './components/google-user-search-form';
import { GoogleUserTable } from './components/google-user-table';
import { GuestUserSearchForm } from './components/guest-user-search-form';
import { GuestUserTable } from './components/guest-user-table';

export type GoogleUser = {
  id: string;
  name: string;
  email: string;
  emailVerified: any;
  image: string;
  device: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};
export type GuestUser = {
  id: string;
  name: string;
  uuid: string;
  device: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};
export type GoogleFormValues = {
  name: string;
  email: string;
  status: string;
};
export type GuestFormValues = {
  uuid: string;
  status: string;
};

const initialPaginationData: PaginationData = {
  page: 1,
  perPage: 10,
  total: 0,
  totalPages: 0,
};
const initialGoogleFormValues: GoogleFormValues = {
  name: '',
  email: '',
  status: 'ALL',
};
const initialGuestFormValues: GuestFormValues = {
  uuid: '',
  status: 'ALL',
};

export default function User() {
  const { data: session, status } = useSession();
  const [page, setPage] = useState(1);

  const [tab, setTab] = useState('google');
  const [googleUsers, setGoogleUsers] = useState<GoogleUser[]>([]);
  const [guestUsers, setGuestUsers] = useState<GuestUser[]>([]);

  const [googleForm, setGoogleForm] = useState(initialGoogleFormValues);
  const [guestForm, setGuestForm] = useState(initialGuestFormValues);

  const [paginationValues, setPaginationValues] = useState<PaginationData>(initialPaginationData);

  const requestUsers = async () => {
    if (tab == 'google') {
      const resData = await request(URL_USERS_GOOGLE, {
        ...googleForm,
        page: page,
        perPage: 10,
      });

      setGoogleUsers(resData.data);
      setPaginationValues(resData.pagination);
    } else if (tab == 'guest') {
      const resData = await request(URL_USERS_GUEST, {
        ...guestForm,
        page: page,
        perPage: 10,
      });
      setGuestUsers(resData.data);
      setPaginationValues(resData.pagination);
    }
  };

  const router = useRouter();

  const onTabChange = (value: string) => {
    setTab(value);
    setPage(1);
  };

  const handleGoogleFormSubmit = async (values: GoogleFormValues) => {
    setGoogleForm(values);
  };

  const handleGuestFormSubmit = async (values: GuestFormValues) => {
    setGuestForm(values);
  };

  const handlePageChange = (pages: number) => {
    setPage(pages);
  };

  const handleActionClick = async (actionName: string, data: string) => {
    if (actionName) {
      let res;
      if (tab == 'google') {
        res = await request(URL_USERS_UPDATE_GOOGLE, {
          id: data,
          status: actionName,
        });
      } else if (tab == 'guest') {
        res = await request(URL_USERS_UPDATE_GUEST, {
          uuid: data,
          status: actionName,
        });
      }

      if (res?.success) {
        toast({
          title: res?.message,
        });
      }
      requestUsers();
    }
  };

  useEffect(() => {
    if (status === 'authenticated' && session.user) {
      requestUsers();
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, []);

  useEffect(() => {
    requestUsers();
  }, [tab, page, googleForm, guestForm]);

  return (
    <div className=" flex flex-col gap-2">
      {status === 'authenticated' && session.user && (
        <>
          <Tabs value={tab} onValueChange={onTabChange}>
            <div className=" flex flex-row justify-center">
              <TabsList className="grid grid-cols-2 w-[400px]">
                <TabsTrigger value="google">Google Users</TabsTrigger>
                <TabsTrigger value="guest">Guest Users</TabsTrigger>
              </TabsList>
            </div>
            <br />
            <h2 className="gap-2">
              <TabsContent value="google" className="w-full">
                <h1 className=" font-bold text-xl mb-2"> Users </h1>
                <GoogleUserSearchForm onFormSubmit={handleGoogleFormSubmit} />
                <GoogleUserTable user={googleUsers} onActionClick={handleActionClick} />
              </TabsContent>
              <TabsContent value="guest">
                <h1 className=" font-bold text-xl mb-2"> Guest Users </h1>
                <GuestUserSearchForm onFormSubmit={handleGuestFormSubmit} />
                <GuestUserTable user={guestUsers} onActionClick={handleActionClick} />
              </TabsContent>
            </h2>
          </Tabs>

          <AdminPagination pagination={paginationValues} onPageChange={handlePageChange} />
        </>
      )}
    </div>
  );
}
