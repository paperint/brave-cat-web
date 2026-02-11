'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AdsFilterData } from '../page';

const formSchema = z.object({
  ads: z.string({ message: 'Please Input String' }),
  status: z.string(),
});

type PropType = {
  onFormSubmit: (data: AdsFilterData) => void;
};

export function AdsForm(props: PropType) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ads: '',
      status: 'ALL',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    props.onFormSubmit(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-row gap-4">
        <FormField
          control={form.control}
          name="ads"
          render={({ field }) => (
            <FormItem>
              <FormControl className=" min-w-64">
                <Input placeholder="Ads" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem className=" min-w-32">
              <Select onValueChange={field.onChange} defaultValue="ALL">
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="ALL">All Status</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="EXPIRED">Expired</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Search</Button>
      </form>
    </Form>
  );
}
