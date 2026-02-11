import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import RedeemSigninForm from './redeem-signin-form';

type Props = {};

const RedeemSigninModal = (props: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="h-full py-1 px-4" variant={'outline'}>
          Sign in
        </Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col items-center justify-center w-full">
        <DialogHeader className="col-span-5">
          <DialogTitle className="text-center">Brave CAT</DialogTitle>
          <DialogDescription className="text-center">Account Log In</DialogDescription>
        </DialogHeader>
        <RedeemSigninForm />
      </DialogContent>
    </Dialog>
  );
};

export default RedeemSigninModal;
