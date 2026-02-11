import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { GameTrans } from "../page";
import { GameTransTableRow } from "./game-trans-table-row";

type PropType = {
  data: GameTrans[];
  onActionClick: (action: string, code: string) => void;
};

export function GameTransTable(props: PropType) {
  function onActionClick(action: string, code: string) {
    props.onActionClick(action, code);
  }

  return (
    <Table className="w-full">
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead align="center">Status</TableHead>
          <TableHead align="right">Time (s)</TableHead>
          <TableHead>Device</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>UpdatedAt At</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {props.data?.map((trans) => (
          <GameTransTableRow
            data={trans}
            onActionClick={onActionClick}
            key={trans.id}
          />
        ))}
      </TableBody>
    </Table>
  );
}
