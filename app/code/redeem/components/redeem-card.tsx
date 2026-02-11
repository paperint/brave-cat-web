'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { LucideCircleCheck, LucideCircleX } from 'lucide-react';

import { URL_REDEEM_CODE } from '@/constant/url';
import { request } from '@/lib/request';
import { useSession } from 'next-auth/react';
import { useState } from 'react';
import RedeemModal from './redeem-modal';

const FormSchema = z.object({
  code: z.string().min(4, {
    message: 'Redemtion code is invalid.',
  }),
  device: z.string(),
});

const RedeemCard = () => {
  const { data: session, status } = useSession();
  const [modal, setModal] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      code: '',
      device: 'Web',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    try {
      const params = {
        code: data.code,
        device: data.device,
        email: session?.user?.email,
      };
      const res = await request(URL_REDEEM_CODE, params);
      if (res?.success) {
        setModal('success');
      } else {
        setModal('unsuccess');
        setErrorMessage(res?.message);
      }
    } catch (error) {
      console.log('error: ', error);
    }
  }
  return (
    <>
      <Card className="w-full py-4 relative">
        <CardContent className="grid grid-cols-1 md:grid-cols-11">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4 md:w-full md:col-span-5"
            >
              <CardTitle className="text-center font-medium text-lg">Redeem Code</CardTitle>
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem className="md:justify-center">
                    <FormLabel>Redemption Code</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter redemtion code" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full"
                disabled={status !== 'authenticated' ? true : false}
              >
                Redeem Code
              </Button>
            </form>
          </Form>
          <Separator className="w-full my-4 bg-slate-500 md:hidden" />
          <Separator
            className="w-full my-4 bg-slate-500 md:col-span-1 md:w-[1px] mx-auto max-md:hidden"
            orientation="vertical"
          />
          <div className="space-y-4 md:col-span-5 col-span-1">
            <h4 className="font-medium text-lg text-center">About Code Redemtion</h4>
            <div className="h-44 overflow-auto md:h-56">
              <ol className="list-decimal list-inside text-sm">
                {Array.from({ length: 8 }).map((_, index) => {
                  return (
                    <li key={index}>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur, quidem.
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </CardContent>
        {status !== 'authenticated' && (
          <div className="absolute -top-5 right-0">
            <p className="text-xs text-red-500 text-center">*Please sign in to redeem code.</p>
          </div>
        )}
      </Card>
      {modal === 'success' && (
        <RedeemModal
          description="Redemtion code successful."
          icon={<LucideCircleCheck className="text-green-500 w-16 h-16 mx-auto" />}
          onClose={() => setModal('')}
        />
      )}
      {modal === 'unsuccess' && (
        <RedeemModal
          description={errorMessage}
          icon={<LucideCircleX className="text-red-500 w-16 h-16 mx-auto" />}
          onClose={() => setModal('')}
        />
      )}
    </>
  );
};

export default RedeemCard;
