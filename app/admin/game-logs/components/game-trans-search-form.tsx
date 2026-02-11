'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { MSG_ERROR_REQUIRED_FIELD } from '@/constant/message';
import { GameTransFilterData } from '../page';
import { GameTranStatusForm } from './game-trans-status-form';

const formSchema = z.object({
  status: z.string({ message: MSG_ERROR_REQUIRED_FIELD }),
});

type PropType = {
  onFormSubmit: (data: GameTransFilterData) => void;
};

export function GameTransSearchForm(props: PropType) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      status: 'ALL',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    props.onFormSubmit(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className=" flex flex-row gap-4">
        <GameTranStatusForm form={form} name="status" className="min-w-44" />
        <Button type="submit">Search</Button>
      </form>
    </Form>
  );
}
