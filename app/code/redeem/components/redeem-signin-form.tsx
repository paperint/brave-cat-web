'use client';

import { Button } from '@/components/ui/button';
import { signIn } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

type Props = {};

const RedeemSigninForm = (props: Props) => {
  const router = useRouter();

  return (
    <div className="w-fit flex items-center justify-center">
      <Button
        variant={'outline'}
        className="w-fit inline-flex gap-2 items-center justify-center py-1 mx-auto"
        onClick={() => signIn('google')}
      >
        <div className="relative size-5 ">
          <Image
            src={'/google-icon.png'}
            alt="google-icon"
            sizes="100%"
            fill
            className="w-full h-full object-contain"
          />
        </div>
        <p className="font-medium text-slate-400">Sign in with Google</p>
      </Button>
    </div>
  );
};

export default RedeemSigninForm;
