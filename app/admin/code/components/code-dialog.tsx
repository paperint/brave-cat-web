'use client';

import { IoSettingsOutline } from 'react-icons/io5';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from '@/components/ui/use-toast';
import { URL_CONDITION_REWARD, URL_UPDATE_CONDITION_REWARD } from '@/constant/url';
import { request } from '@/lib/request';
import { useEffect, useState } from 'react';
import { SettingForm } from './code-setting-form';

export type ConditionReward = {
  defaultMin: number;
  customMin: number;
  startAt: Date;
  expiredAt: Date;
};

export type ConditionUpdate = {
  default: {
    minPoint: number;
  };
  custom: {
    minPoint: number;
    startAt: Date;
    expiredAt: Date;
  };
};
const initialConditionReward: ConditionReward = {
  defaultMin: 0,
  customMin: 0,
  startAt: new Date(),
  expiredAt: new Date(),
};

export function CodeDialog() {
  const [open, setOpen] = useState(false);
  const [condition, setCondition] = useState<ConditionReward>();

  const requestCondition = async () => {
    const resData = await request(URL_CONDITION_REWARD);

    if (resData?.success) {
      const values: ConditionReward = {
        defaultMin: resData.data[0].point,
        customMin: resData.data[1].point,
        startAt: new Date(resData.data[1].startAt),
        expiredAt: new Date(resData.data[1].expiredAt),
      };
      setCondition(values);
    } else {
      setCondition(initialConditionReward);
    }
  };

  const requestUpdateCondition = async (vales: ConditionUpdate) => {
    const resData = await request(URL_UPDATE_CONDITION_REWARD, vales);

    if (resData?.success) {
      toast({
        title: resData?.message,
      });

      setOpen(false);
    } else {
      toast({
        variant: 'destructive',
        title: resData?.message,
      });
    }
  };

  async function handleFormSubmit(vales: ConditionUpdate) {
    await requestUpdateCondition(vales);
  }

  useEffect(() => {
    requestCondition();
  }, [open]);

  return (
    <Dialog
      open={open}
      onOpenChange={() => {
        setOpen(!open);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" className=" gap-2">
          <IoSettingsOutline /> Setting
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Default</DialogTitle>
          <DialogDescription>Conditions for receiving code.</DialogDescription>
        </DialogHeader>
        {condition && <SettingForm initData={condition} onFormSubmit={handleFormSubmit} />}
      </DialogContent>
    </Dialog>
  );
}
