import { NextRequest, NextResponse } from 'next/server';

import {
  MSG_ERROR_401,
  MSG_ERROR_401_OLD_DEVICE,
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

    if (typeof params === 'string') {
      params = JSON.parse(params);
    }

    const fieldsValidation = [{ name: 'name', type: 'string' }];

    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      let user;
      let userType: string = '';

      if (email) {
        userType = 'GOOGLE';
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
        userType = 'GUEST';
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

      const weaponSelected = user.playerWeapon.filter((weapon) => {
        return weapon.name === params.name;
      });

      if (weaponSelected.length > 0) {
        _res['message'] = _res['message'] = 'Already have this weapon.!';
        return NextResponse.json(_res, { status: 201 });
      }

      const nextWeapon = await db.m_Weapon.findUnique({
        where: {
          name: params.name,
        },
      });

      let weapon;
      if (user && nextWeapon) {
        if (user.playerData[0].gold < nextWeapon.gold) {
          _res['message'] = _res['message'] = 'Gold less than specified!';
          return NextResponse.json(_res, { status: 201 });
        }

        //   if (weaponSelected[0].exp < nextWeapon.gold) {
        //     _res['message'] = _res['message'] = 'Expertise less than specified!';
        //     return NextResponse.json(_res, { status: 201 });
        //   }

        if (userType === 'GOOGLE') {
          weapon = await db.playerWeapon.create({
            // where: {
            // },
            data: {
              userId: user.id,
              name: params.name,
              // exp: weaponSelected[0].exp - nextWeapon.gold,
            },
          });
        }

        if (userType === 'GUEST') {
          weapon = await db.playerWeapon.create({
            // where: {
            // },
            data: {
              guestUserId: user.id,
              name: params.name,
              // exp: weaponSelected[0].exp - nextWeapon.exp,
            },
          });
        }

        await db.playerData.update({
          where: {
            id: user.playerData[0].id,
          },
          data: {
            gold: user.playerData[0].gold - nextWeapon.gold,
          },
        });
      }

      if (weapon) {
        _res['success'] = true;
        _res['message'] = 'Success';
        _res['data'] = {
          id: weapon.id,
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
