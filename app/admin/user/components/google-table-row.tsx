import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import { GoogleUser } from "../page";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { TableCell, TableRow } from "@/components/ui/table";
import { toShortThaiDateAndTime } from "@/lib/date";

type Props = {
  google: GoogleUser;
  onActionClick: (action: string, id: string) => void;
};

export function GoogleUserTableRow(props: Props) {
  const { id, image, name, email, createdAt, status } = props.google;

  function onActionClick(action: string, id: string) {
    props.onActionClick(action, id);
  }
  return (
    <TableRow key={id}>
      <TableCell className="flex items-center gap-2 font-bold">
        <Image
          src={image || "/themes/common/bc-icon.png"}
          width={30}
          height={30}
          alt={`image-${name}`}
          className="rounded-full"
        />
        {name}
      </TableCell>
      <TableCell className="font-bold">{email}</TableCell>
      <TableCell>{toShortThaiDateAndTime(createdAt) + " น."}</TableCell>
      <TableCell className="text-center font-bold uppercase">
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
      <TableCell className="text-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <DotsHorizontalIcon className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              className="font-semibold"
              onSelect={() => onActionClick("ACTIVE", id)}
            >
              Active User
            </DropdownMenuItem>
            <Separator />
            <DropdownMenuItem
              className="font-semibold text-red-500"
              onSelect={() => onActionClick("INACTIVE", id)}
            >
              Inactive User
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
