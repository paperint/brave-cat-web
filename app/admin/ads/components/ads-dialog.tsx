'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// import { RiAddLargeLine } from 'react-icons/ri';
import { X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { z } from 'zod';

import CalendarField from '@/components/form-fields/calendar.field';
import TextField from '@/components/form-fields/text-field';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from '@/components/ui/dialog';
import { Form } from '@/components/ui/form';
import { toast } from '@/components/ui/use-toast';
import { MSG_FIELD_REQUIRED } from '@/constant/message';
import { URL_CREATE_ADS, URL_UPDATE_ADS } from '@/constant/url';
import { request } from '@/lib/request';

import dayjs from 'dayjs';
import AdsVideoUpload from './ads-video-upload';
import { zodInputStringPipe } from './zod-type-input';

const formSchema = z
  .object({
    url: z.string().min(1, MSG_FIELD_REQUIRED),
    name: z.string().min(1, MSG_FIELD_REQUIRED),
    description: z.string().min(1, MSG_FIELD_REQUIRED),
    link: z.string().min(0),
    time: zodInputStringPipe(z.number().positive(MSG_FIELD_REQUIRED)),
    startAt: z.date({ required_error: MSG_FIELD_REQUIRED }),
    expiredAt: z.date({ required_error: MSG_FIELD_REQUIRED }),
    owner: z.string().min(1, MSG_FIELD_REQUIRED),
  })
  .refine((data) => data.expiredAt > data.startAt, {
    message: 'วันที่สิ้นสุดไม่สามารถน้อยกว่าวันเริ่มต้นได้.',
    path: ['expiredAt'],
  });

type Props = {
  updated: boolean;
  variant?: any;
  className?: string;
  open: boolean;
  data?: any;
  setIsOpen: (value: boolean) => void;
};

export function AdsDialog(props: Props) {
  const { open, setIsOpen, data, updated } = props;

  const router = useRouter();

  const initialValues = useMemo(
    () => ({
      url: data ? data.url : '',
      name: data ? data.name : '',
      description: data ? data.description : '',
      link: data ? data.link : '',
      startAt: data ? new Date(data.startAt) : new Date(),
      expiredAt: data ? new Date(data.expiredAt) : new Date(),
      time: data ? data.time.toString() : '',
      owner: data ? data.owner : '',
    }),
    [data]
  );

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: initialValues,
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      if (updated) {
        const params = {
          ...values,
          id: data.id,
          expiredAt: dayjs(values.expiredAt).hour(23).minute(59).second(59).toDate(),
        };
        const res = await request(URL_UPDATE_ADS, params);
        if (res?.success) {
          toast({
            title: 'แก้ไข Ads สำเร็จ',
          });
          window.location.reload();
        } else {
          toast({
            variant: 'destructive',
            title: res?.message,
          });
        }
      } else {
        const res = await request(URL_CREATE_ADS, values);
        if (res?.success) {
          toast({
            title: 'สร้าง Ads สำเร็จ',
          });
          window.location.reload();
        } else {
          toast({
            variant: 'destructive',
            title: res?.message,
          });
        }
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'ไม่สามารถสร้าง Ads ได้',
      });
    }
  };

  return (
    <Dialog open={open}>
      <DialogContent className="w-full max-w-5xl h-5/6 overflow-auto flex gap-4">
        <DialogTitle>
          <span className="sr-only">upload & edit form</span>
        </DialogTitle>
        <div className=" h-full w-full flex items-center justify-center">
          <AdsVideoUpload form={form} />
        </div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-5 w-full h-full justify-between overflow-auto scrollbar px-2"
          >
            <TextField form={form} name="url" label="URL" className="hidden" />
            <TextField form={form} name="name" label="Name" />
            <TextField form={form} name="description" label="Description" />
            <TextField form={form} name="link" label="Link (Optional)" />
            <TextField form={form} name="time" label="Time (sec)" />
            <CalendarField form={form} name="startAt" label="Start At" open={open} />
            <CalendarField form={form} name="expiredAt" label="Expired At" open={open} />
            <TextField form={form} name="owner" label="Owner" />
            <DialogFooter>
              <Button type="submit" className="w-full">
                Save
              </Button>
            </DialogFooter>
          </form>
        </Form>
        <DialogClose
          onClick={() => setIsOpen(false)}
          className="absolute z-20 right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
        >
          <X className="h-4 w-4" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
