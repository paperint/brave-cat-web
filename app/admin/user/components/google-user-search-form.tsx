'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { MSG_ERROR_REQUIRED_FIELD } from '@/constant/message';
import { AdminFormField } from '../../components/text-input-field';
import { GoogleFormValues } from '../page';
import { UserStatusForm } from './user-status-form';

const formSchema = z.object({
  name: z.string({ message: MSG_ERROR_REQUIRED_FIELD }),
  email: z.string({ message: MSG_ERROR_REQUIRED_FIELD }),
  status: z.string(),
});

type PropType = {
  onFormSubmit: (data: GoogleFormValues) => void;
};

export function GoogleUserSearchForm(props: PropType) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      status: 'ALL',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    props.onFormSubmit(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className=" flex flex-row w-full gap-4">
        <AdminFormField form={form} name="name" placeholder="Name" />
        <AdminFormField form={form} name="email" placeholder="Email" />
        <UserStatusForm form={form} name="status" className="min-w-32" />
        <Button type="submit">Search</Button>
      </form>
    </Form>
  );
}
