import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Purchase } from "../page";
import { PurchaseTableRow } from "./purchase-table-row";

type PropType = {
  data: Purchase[];
  onActionClick: (action: string, code: string) => void;
};

export function PurchaseTable(props: PropType) {
  function onActionClick(action: string, code: string) {
    props.onActionClick(action, code);
  }

  return (
    <Table className="w-full">
      <TableHeader>
        <TableRow>
          <TableHead>Package Name</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Device</TableHead>
          <TableHead>Created At</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {props.data?.map((purchase) => (
          <PurchaseTableRow
            pack={purchase}
            onActionClick={onActionClick}
            key={purchase.id}
          />
        ))}
      </TableBody>
    </Table>
  );
}
