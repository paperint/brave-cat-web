import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import dayjs from "dayjs";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toShortThaiDateAndTime } from "@/lib/date";
import { useState } from "react";
import { Ads } from "../page";
import { AdsDialog } from "./ads-dialog";

type PropType = {
  ads: Ads[];
  //   onExpiredClicked: (code: string) => void;
};

export function AdsTable(props: PropType) {
  const [open, setOpen] = useState<boolean>(false);
  const [user, setUser] = useState<Ads | null>(null);
  function handleOnClickedEdit(user: any) {
    setUser(user);
    setOpen(true);
  }

  return (
    <Table className="w-full">
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Description</TableHead>
          <TableHead className="text-right">View</TableHead>
          <TableHead>Start At</TableHead>
          <TableHead>Expired At</TableHead>
          <TableHead className="text-center">Status</TableHead>
          <TableHead className="text-center">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {props &&
          props?.ads?.map((ads) => (
            <TableRow key={ads.id}>
              <TableCell className="font-bold">{ads.name}</TableCell>
              <TableCell className="">{ads.description}</TableCell>
              <TableCell className="text-right">{ads.views}</TableCell>
              <TableCell>
                {toShortThaiDateAndTime(ads.startAt) + " น."}
              </TableCell>
              <TableCell>
                {toShortThaiDateAndTime(ads.expiredAt) + " น."}
              </TableCell>
              <TableCell className="text-center font-bold uppercase">
                {dayjs().isBefore(dayjs(ads.expiredAt).toDate()) ? (
                  <Badge variant="active">ACTIVE</Badge>
                ) : (
                  <Badge variant={"destructive"}>EXPIRED</Badge>
                )}
              </TableCell>
              <TableCell className="text-center">
                {/* {dayjs().isBefore(dayjs(ads.expiredAt).toDate()) && ( */}
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <DotsHorizontalIcon className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      className="font-semibold"
                      onSelect={() => handleOnClickedEdit(ads)}
                    >
                      Edit
                    </DropdownMenuItem>
                    {/* <Separator /> */}
                    {/* <DropdownMenuItem
                    className=" font-semibold text-red-500"
                    onSelect={() => handleOnClickedDelete(ads.id)}
                  >
                    Delete
                  </DropdownMenuItem> */}
                  </DropdownMenuContent>
                </DropdownMenu>
                {/* )} */}
              </TableCell>
            </TableRow>
          ))}
        {open && (
          <AdsDialog
            updated={true}
            open={open}
            setIsOpen={setOpen}
            data={user}
            variant="ghost"
            className="h-full w-full p-0 px-0 py-0 text-sm"
          />
        )}
      </TableBody>
    </Table>
  );
}
