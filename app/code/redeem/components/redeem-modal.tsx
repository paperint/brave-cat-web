'use client';

import { Dialog, DialogContent, DialogFooter, DialogHeader } from '@/components/ui/dialog';
import { useEffect, useState } from 'react';

type Props = {
  description: string;
  icon: React.ReactNode;
  onClose: () => void;
};

const RedeemModal = (props: Props) => {
  const { description, icon, onClose } = props;

  const [isOpen, setIsOpen] = useState<boolean>(true);

  useEffect(() => {
    if (!isOpen) {
      onClose();
    }
  }, [isOpen, onClose]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-sm sm:max-w-md rounded-md">
        <DialogHeader>{icon}</DialogHeader>
        <DialogFooter className="mx-auto">
          <p>{description}</p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default RedeemModal;

/* <LucideCircleCheck className="text-green-500 w-16 h-16 mx-auto" /> */
//   Redemtion code successful.
