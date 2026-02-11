import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { GoogleUser } from "../page";
import { GoogleUserTableRow } from "./google-table-row";

type PropType = {
  user: GoogleUser[];
  onActionClick: (action: string, id: string) => void;
};

export function GoogleUserTable(props: PropType) {
  function onActionClick(action: string, id: string) {
    props.onActionClick(action, id);
  }

  return (
    <Table className="w-full">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead className="text-center">Status</TableHead>
          <TableHead className="text-center">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {props.user?.map((user, index) => (
          <GoogleUserTableRow
            google={user}
            onActionClick={onActionClick}
            key={user.name + index}
          />
        ))}
      </TableBody>
    </Table>
  );
}
