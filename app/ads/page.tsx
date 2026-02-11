'use client';

import { URL_ADS } from '@/constant/url';
import { request } from '@/lib/request';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Ads() {
  const { data: session, status } = useSession();

  const [ads, setAds] = useState();

  const router = useRouter();

  const requestAds = async () => {
    // "status": "ALL",

    const ads = await request(URL_ADS);

    setAds(ads);
  };

  useEffect(() => {
    if (status === 'authenticated' && session.user) {
      requestAds();
    }
  }, [status, session]);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/');
    }
  }, [status, router]);

  return (
    <>
      {status === 'authenticated' && session.user && (
        <div className="flex h-screen items-center justify-center">
          <h1>Ads</h1>
          <p> {JSON.stringify(ads)}</p>
        </div>
      )}
    </>
  );
}
