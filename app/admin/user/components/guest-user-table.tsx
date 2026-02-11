import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { GuestUser } from "../page";
import { GuestUserTableRow } from "./guest-table-row";

type PropType = {
  user: GuestUser[];
  onActionClick: (action: string, uuid: string) => void;
};

export function GuestUserTable(props: PropType) {
  function onActionClick(action: string, uuid: string) {
    props.onActionClick(action, uuid);
  }

  return (
    <Table className="w-full">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>UUID</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead className="text-center">Status</TableHead>
          <TableHead className="text-center">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {props.user?.map((user) => (
          <GuestUserTableRow
            guest={user}
            onActionClick={onActionClick}
            key={user.uuid}
          />
        ))}
      </TableBody>
    </Table>
  );
}
