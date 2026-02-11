import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import dayjs from "dayjs";

import { TableCell, TableRow } from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

import { toShortThaiDateAndTime } from "@/lib/date";
import { Purchase } from "../page";

type Props = {
  pack: Purchase;
  onActionClick: (action: string, code: string) => void;
};

export function PurchaseTableRow(props: Props) {
  const {
    id,
    name,
    description,
    packId,
    device,
    userId,
    email,
    packName,
    price,
    createdAt,
    updatedAt,
  } = props.pack;
  function onActionClick(action: string, code: string) {
    props.onActionClick(action, code);
  }

  return (
    <TableRow key={id} className=" h-14">
      <TableCell className=" font-bold">{packName}</TableCell>
      <TableCell>{description}</TableCell>
      <TableCell>{name}</TableCell>
      <TableCell>{email}</TableCell>
      <TableCell>{device}</TableCell>
      <TableCell>{toShortThaiDateAndTime(createdAt) + " น."}</TableCell>
      <TableCell className="uppercase text-center font-bold"></TableCell>
    </TableRow>
  );
}
