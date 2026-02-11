import { GuestUser } from "../page";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import dayjs from "dayjs";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableCell, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { toShortThaiDateAndTime } from "@/lib/date";

type Props = {
  guest: GuestUser;
  onActionClick: (action: string, id: string) => void;
};

export function GuestUserTableRow(props: Props) {
  const { id, name, uuid, createdAt, status } = props.guest;

  function onActionClick(action: string, id: string) {
    props.onActionClick(action, id);
  }
  return (
    <TableRow key={id}>
      <TableCell className="font-bold">{name}</TableCell>
      <TableCell className="font-bold">{uuid}</TableCell>
      <TableCell>{toShortThaiDateAndTime(createdAt) + " น."}</TableCell>
      <TableCell className="uppercase text-center font-bold">
        {status === "ACTIVE" ? (
          <Badge
            variant="secondary"
            className="bg-green-300 pt-1 hover:bg-green-500"
          >
            ACTIVE
          </Badge>
        ) : (
          <Badge variant={"destructive"}>INACTIVE</Badge>
        )}
      </TableCell>
      <TableCell className=" text-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <DotsHorizontalIcon className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              className=" font-semibold"
              onSelect={() => onActionClick("ACTIVE", uuid)}
            >
              Active User
            </DropdownMenuItem>
            <Separator />
            <DropdownMenuItem
              className=" font-semibold text-red-500"
              onSelect={() => onActionClick("INACTIVE", uuid)}
            >
              Inactive User
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
