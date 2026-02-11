import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import RedeemSigninForm from './redeem-signin-form';

type Props = {};

const RedeemSigninDrawer = (props: Props) => {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button className="h-full py-1 px-4" variant={'outline'}>
          Sign in
        </Button>
      </DrawerTrigger>
      <DrawerContent className="pb-6">
        <DrawerHeader>
          <DrawerTitle>Brave CAT</DrawerTitle>
          <DrawerDescription>Account Log In</DrawerDescription>
        </DrawerHeader>
        <RedeemSigninForm />
      </DrawerContent>
    </Drawer>
  );
};

export default RedeemSigninDrawer;
