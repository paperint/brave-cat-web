import { NextRequest, NextResponse } from 'next/server';

import {
  MSG_ERROR_401,
  MSG_ERROR_401_OLD_DEVICE,
  MSG_ERROR_DATA_INCORRECT,
  MSG_ERROR_USER_NOT_FOUND,
} from '@/constant/message';
import { generateResponse, handleExaption, validateFields } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyToken } from '@/lib/token-verification';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const account = await verifyToken(req);
    if (!account) {
      _res['message'] = MSG_ERROR_401;

      return NextResponse.json(_res, { status: 401 });
    }

    const { email, name } = account;

    let params = await req.json();

    if (params?.level > 10) {
      _res['message'] = _res['message'] = MSG_ERROR_DATA_INCORRECT;
      return NextResponse.json(_res, { status: 201 });
    }

    if (typeof params === 'string') {
      params = JSON.parse(params);
    }

    const fieldsValidation = [
      { name: 'id', type: 'string' },
      { name: 'level', type: 'number' },
    ];

    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      let user;

      if (email) {
        user = await db.user.findUnique({
          where: {
            email: email,
          },
          include: {
            playerData: {
              select: {
                id: true,
                level: true,
                exp: true,
                gold: true,
              },
            },
            // playerWorld: {
            //   select: {
            //     name: true,
            //     stages: true,
            //   },
            // },
            playerWeapon: {
              select: {
                id: true,
                name: true,
                level: true,
                exp: true,
                gold: true,
              },
            },
          },
        });
      } else if (name) {
        user = await db.guestUser.findUnique({
          where: {
            name: name,
          },
          include: {
            playerData: {
              select: {
                id: true,
                level: true,
                exp: true,
                gold: true,
              },
            },
            // playerWorld: {
            //   select: {
            //     name: true,
            //     stages: true,
            //   },
            // },
            playerWeapon: {
              select: {
                id: true,
                name: true,
                level: true,
                exp: true,
                gold: true,
              },
            },
          },
        });
      }

      // @ts-ignore
      if (user?.deviceId !== account.deviceId) {
        _res['success'] = false;
        _res['message'] = MSG_ERROR_401_OLD_DEVICE;
        _res['data'] = {};
        return NextResponse.json(_res, { status: 401 });
      }

      if (!user || user.status !== 'ACTIVE') {
        _res['message'] = _res['message'] = MSG_ERROR_USER_NOT_FOUND;
        return NextResponse.json(_res, { status: 201 });
      }

      // const oldWeaponData = user.playerWeapon.filter((weapon) => {
      //   return weapon.id === params.id;
      // });

      const oldWeaponData = await db.playerWeapon.findUnique({
        where: {
          id: params.id,
        },
        select: {
          id: true,
          name: true,
          level: true,
          exp: true,
          gold: true,
        },
      });

      let mWeaponExp = await db.m_WeaponExpertise.findMany({
        where: {
          level: {
            gt: oldWeaponData?.level,
            lte: params.level,
          },
        },
      });

      let expUse = 0;
      let goldUse = 0;

      mWeaponExp.map((level) => {
        expUse += level.exp;
        goldUse += level.gold;
        return level;
      });

      if (!oldWeaponData) {
        _res['message'] = MSG_ERROR_USER_NOT_FOUND;

        return NextResponse.json(_res, { status: 401 });
      } else if (oldWeaponData?.exp < expUse || user.playerData[0].gold < goldUse) {
        _res['message'] = MSG_ERROR_DATA_INCORRECT;
        return NextResponse.json(_res, { status: 201 });
      }

      let weapon = await db.playerWeapon.update({
        where: {
          id: params.id,
        },
        data: {
          level: params.level,
          exp: { decrement: expUse },
        },
      });

      await db.playerData.update({
        where: {
          id: user.playerData[0].id,
        },
        data: {
          gold: { decrement: goldUse },
        },
      });

      // const weaponSelected = user.playerWeapon.filter((weapon) => {
      //   return weapon.name === params.name;
      // });

      // const nextWeapon = await db.m_WeaponExpertise.findUnique({
      //   where: {
      //     level: weaponSelected[0].level + 1,
      //   },
      // });

      // let weapon;
      // if (user && nextWeapon) {
      //   if (user.playerData[0].gold < nextWeapon.gold) {
      //     _res['message'] = _res['message'] = 'Gold less than specified!';
      //     return NextResponse.json(_res, { status: 201 });
      //   }

      //   if (weaponSelected[0].exp < nextWeapon.exp) {
      //     _res['message'] = _res['message'] = 'Expertise less than specified!';
      //     return NextResponse.json(_res, { status: 201 });
      //   }

      //   if (weaponSelected.length <= 0) {
      //     _res['message'] = _res['message'] = 'Weapon not found!';
      //     return NextResponse.json(_res, { status: 201 });
      //   }

      //   weapon = await db.playerWeapon.update({
      //     where: {
      //       id: user.playerWeapon[0].id,
      //     },
      //     data: {
      //       name: params.name,
      //       level: { increment: 1 },
      //       exp: { increment: nextWeapon.exp },
      //     },
      //   });

      //   await db.playerData.update({
      //     where: {
      //       id: user.playerData[0].id,
      //     },
      //     data: {
      //       gold: user.playerData[0].gold - nextWeapon.gold,
      //     },
      //   });
      // }

      if (weapon) {
        _res['success'] = true;
        _res['message'] = 'Success';
        _res['data'] = {
          name: weapon.name,
          level: weapon.level,
          exp: weapon.exp,
        };

        return NextResponse.json(_res, { status: 201 });
      }
    } else {
      _res['message'] = validation.message;

      return NextResponse.json(_res, { status: 201 });
    }
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = {};
    return NextResponse.json(_res, { status: 201 });
  }
}
