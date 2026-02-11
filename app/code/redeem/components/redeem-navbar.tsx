'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { signOut, useSession } from 'next-auth/react';
import Image from 'next/image';
import RedeemSigninForm from './redeem-signin-form';

type Props = {};

const RedeemNavbar = (props: Props) => {
  const { data: session, status } = useSession();

  return (
    <nav className="w-full h-14">
      <div className="p-2 w-full flex justify-between items-center">
        <h4 className="font-bold">Brave Cat</h4>
        {status !== 'authenticated' && <RedeemSigninForm />}

        {status === 'authenticated' && session?.user?.image && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar>
                <AvatarImage asChild src="/next.svg">
                  <Image
                    src={session?.user?.image}
                    alt={session?.user?.name || 'User'}
                    width={40}
                    height={40}
                  />
                </AvatarImage>
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="">
              <DropdownMenuLabel>{session?.user?.name}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="py-0">
                <Button
                  variant={'ghost'}
                  onClick={() => signOut()}
                  className="p-0 w-full justify-start"
                >
                  Sign out
                </Button>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </nav>
  );
};

export default RedeemNavbar;
