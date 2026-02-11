import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Code } from "../page";
import { CodeTableRow } from "./code-table-row";

type PropType = {
  data: Code[];
  onActionClick: (action: string, code: string) => void;
};

export function CodeTable(props: PropType) {
  function onActionClick(action: string, code: string) {
    props.onActionClick(action, code);
  }

  return (
    <Table className="w-full">
      <TableHeader>
        <TableRow>
          <TableHead>Code</TableHead>
          <TableHead>Create At</TableHead>
          <TableHead>Used At</TableHead>
          <TableHead>Used By Email</TableHead>
          <TableHead className="text-center">Status</TableHead>
          <TableHead className="text-center">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {props.data?.map((code) => (
          <CodeTableRow
            code={code}
            onActionClick={onActionClick}
            key={code.id}
          />
        ))}
      </TableBody>
    </Table>
  );
}
