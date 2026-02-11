'use client';

import { Button } from '@/components/ui/button';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { cn } from '@/lib/utils';

export type PaginationData = {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
};

type PropType = {
  pagination: PaginationData;
  onPageChange: (pages: number) => void;
  className?: string;
};

export function AdminPagination(props: PropType) {
  const { className } = props;
  let pageString: string;
  if (props.pagination.totalPages != 0) {
    if (props.pagination.page === props.pagination.totalPages) {
      pageString = `${(props.pagination.page - 1) * props.pagination.perPage + 1} - ${
        props.pagination.total
      } of ${props.pagination.total} rows`;
    } else {
      pageString = `${(props.pagination.page - 1) * props.pagination.perPage + 1} - ${
        props.pagination.page * props.pagination.perPage
      } of ${props.pagination.total} rows`;
    }
  } else pageString = `0  of 0 rows`;

  return (
    <div className={cn(`"relative w-full flex justify-between px-4"`, className)}>
      <p className=" text-sm font-semibold text-slate-800">{pageString}</p>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <Button
              variant="ghost"
              className={props.pagination.page === 1 ? 'pointer-events-none opacity-50' : undefined}
              onClick={() => {
                props.onPageChange(props.pagination.page - 1);
              }}
            >
              <PaginationPrevious />
            </Button>
          </PaginationItem>

          <PaginationItem>
            <Button
              variant="ghost"
              className={
                props.pagination.page === props.pagination?.totalPages ||
                props.pagination.totalPages === 0
                  ? 'pointer-events-none opacity-50'
                  : undefined
              }
              onClick={() => {
                props.onPageChange(props.pagination.page + 1);
              }}
            >
              <PaginationNext />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
