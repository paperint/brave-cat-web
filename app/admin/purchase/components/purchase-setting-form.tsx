import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarIcon } from '@radix-ui/react-icons';
import { format } from 'date-fns';
import dayjs from 'dayjs';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';

import { cn } from '@/lib/utils';
import { AdminFormField } from '../../components/text-input-field';
import { ConditionReward, ConditionUpdate } from './purchase-dialog';

type PropType = {
  initData: ConditionReward;
  onFormSubmit: (data: ConditionUpdate) => void;
};

const formSchema = z.object({
  defaultMin: z.coerce.number({
    invalid_type_error: 'โปรดระบุตัวเลขเท่านั้น',
  }),
  customMin: z.coerce.number({
    invalid_type_error: 'โปรดระบุตัวเลขเท่านั้น',
  }),
  startAt: z.date(),
  expiredAt: z.date(),
});

export function SettingForm(props: PropType) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: props.initData,
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const updateData: ConditionUpdate = {
      default: {
        minPoint: values.defaultMin,
      },
      custom: {
        minPoint: values.customMin,
        startAt: values.startAt,
        expiredAt: dayjs(values.expiredAt).hour(23).minute(59).second(59).toDate(),
      },
    };
    props.onFormSubmit(updateData);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <AdminFormField form={form} name="defaultMin" label="Min Point" />
        <Separator />
        <DialogHeader>
          <DialogTitle>Custom</DialogTitle>
          <DialogDescription>Override Condition.</DialogDescription>
        </DialogHeader>
        <AdminFormField form={form} name="customMin" label="Min Point" />
        <FormField
          control={form.control}
          name="startAt"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Start At</FormLabel>
              <FormControl>
                <FormItem>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={'outline'}
                        className={cn(
                          'w-full pl-3 text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        {field.value ? format(field.value, 'dd/MM/yyyy') : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start" side="top">
                      {/* <PopoverClose> */}
                      <Calendar
                        mode="single"
                        selected={new Date(field.value)}
                        onSelect={field.onChange}
                        disabled={(date) => date < dayjs().subtract(1, 'day').toDate()}
                        initialFocus
                      />
                      {/* </PopoverClose> */}
                    </PopoverContent>
                  </Popover>
                </FormItem>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="expiredAt"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Expired At</FormLabel>
              <FormControl>
                <FormItem>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={'outline'}
                        className={cn(
                          'w-full pl-3 text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        {field.value ? format(field.value, 'dd/MM/yyyy') : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start" side="top">
                      {/* <PopoverClose> */}
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                      {/* </PopoverClose> */}
                    </PopoverContent>
                  </Popover>
                </FormItem>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter>
          <Button className=" w-full" type="submit">
            Save
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
