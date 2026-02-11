import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type Props = {
  form: any;
  name: string;
  label?: string;
  type?: string;
  className?: string;
  placeholder?: string;
};

export function AdminFormField(props: Props) {
  const { form, name, label, className, type = 'text', placeholder } = props;
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn('', className)}>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl className=" min-w-64">
            <Input {...field} type={type} placeholder={placeholder} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
