import { TableCell, TableRow } from '@/components/ui/table';

import { Badge } from '@/components/ui/badge';
import { toShortThaiDateAndTime } from '@/lib/date';
import { GameTrans } from '../page';

type Props = {
  data: GameTrans;
  onActionClick: (action: string, code: string) => void;
};

export function GameTransTableRow(props: Props) {
  const { id, status, time, device, createdAt, updatedAt } = props.data;
  function onActionClick(action: string, code: string) {
    props.onActionClick(action, code);
  }

  return (
    <TableRow key={id} className=" h-14">
      <TableCell className=" font-bold">{id}</TableCell>
      <TableCell align="center">
        {status === 'PLAYING' && (
          <Badge variant="secondary" className="bg-green-300 pt-1 hover:bg-green-500">
            {status}
          </Badge>
        )}
        {status === 'END' && <Badge variant="secondary">{status}</Badge>}
      </TableCell>
      <TableCell align="right" width={110}>
        {time}
      </TableCell>
      <TableCell>{device}</TableCell>
      <TableCell>{toShortThaiDateAndTime(createdAt) + ' น.'}</TableCell>
      <TableCell>{toShortThaiDateAndTime(updatedAt) + ' น.'}</TableCell>
      <TableCell className="uppercase text-center font-bold"></TableCell>
    </TableRow>
  );
}
