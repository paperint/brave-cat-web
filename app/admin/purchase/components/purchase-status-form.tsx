import { FormControl, FormField, FormItem } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { PackId } from "../page";

type Props = {
  packId: PackId[];
  form: any;
  name: string;
  className?: string;
};
export function PurchaseStatusForm(props: Props) {
  const { packId, form, name, className } = props;

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn("", className)}>
          <Select onValueChange={field.onChange} defaultValue="ALL">
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="All Package" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {packId.map((pack, index) => (
                <SelectItem value={pack.value} key={pack.label + index}>
                  {pack.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormItem>
      )}
    />
  );
}
