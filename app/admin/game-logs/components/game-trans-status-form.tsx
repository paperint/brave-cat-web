import { FormControl, FormField, FormItem } from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

type Props = {
  form: any;
  name: string;
  className?: string;
};
export function GameTranStatusForm(props: Props) {
  const { form, name, className } = props;

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn('', className)}>
          <Select onValueChange={field.onChange} defaultValue="ALL">
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem value="ALL">All Status</SelectItem>
              <SelectItem value="PLAYING">PLAYING</SelectItem>
              <SelectItem value="END">END</SelectItem>
            </SelectContent>
          </Select>
        </FormItem>
      )}
    />
  );
}
