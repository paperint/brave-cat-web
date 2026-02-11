import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import dayjs from "dayjs";

import { TableCell, TableRow } from "@/components/ui/table";
import { Code } from "../page";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

import { toShortThaiDateAndTime } from "@/lib/date";

type Props = {
  code: Code;
  onActionClick: (action: string, code: string) => void;
};

export function CodeTableRow(props: Props) {
  const { id, code, expiredAt, email, createdAt, usedAt } = props.code;
  function onActionClick(action: string, code: string) {
    props.onActionClick(action, code);
  }

  return (
    <TableRow key={code} className=" h-14">
      <TableCell className=" font-bold">{code}</TableCell>
      <TableCell>{toShortThaiDateAndTime(createdAt) + " น."}</TableCell>
      <TableCell>{usedAt && toShortThaiDateAndTime(usedAt) + " น."}</TableCell>
      <TableCell>{email}</TableCell>
      <TableCell className="uppercase text-center font-bold">
        {email !== null ? (
          <Badge
            variant="secondary"
            className="bg-green-300 pt-1 hover:bg-green-500"
          >
            USED
          </Badge>
        ) : dayjs().isBefore(dayjs(expiredAt).toDate()) ? (
          <Badge variant="secondary">ACTIVE</Badge>
        ) : (
          <Badge variant={"destructive"}>EXPIRED</Badge>
        )}
      </TableCell>
      <TableCell className=" text-center">
        {email !== null ? (
          <></>
        ) : (
          dayjs().isBefore(dayjs(expiredAt).toDate()) && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <DotsHorizontalIcon className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  className=" font-semibold text-red-500"
                  onSelect={() => onActionClick("EXPIRE", code)}
                >
                  Expiry Code
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )
        )}
      </TableCell>
    </TableRow>
  );
}
