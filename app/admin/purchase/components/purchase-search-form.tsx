'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { MSG_ERROR_REQUIRED_FIELD } from '@/constant/message';
import { AdminFormField } from '../../components/text-input-field';
import { PackId, PurchaseFilterData } from '../page';
import { PurchaseStatusForm } from './purchase-status-form';

const formSchema = z.object({
  email: z.string({ message: MSG_ERROR_REQUIRED_FIELD }),
  packId: z.string(),
});

type PropType = {
  packData: PackId[];
  onFormSubmit: (data: PurchaseFilterData) => void;
};

export function PurchaseSearchForm(props: PropType) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      packId: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (values.packId == 'ALL') {
      props.onFormSubmit({ email: values.email, packId: '' });
    } else props.onFormSubmit(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className=" flex flex-row gap-4">
        <AdminFormField form={form} name="email" placeholder="Email" />
        <PurchaseStatusForm
          packId={props.packData}
          form={form}
          name="packId"
          className="min-w-44"
        />
        <Button type="submit">Search</Button>
      </form>
    </Form>
  );
}
