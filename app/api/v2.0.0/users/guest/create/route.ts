import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_500 } from '@/constant/message';
import { generateResponse, handleExaption, validateFields } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { generateAccessToken, generateRefreshToken } from '@/lib/tokens';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    let params = await req.json();

    if (typeof params === 'string') {
      params = JSON.parse(params);
    }

    const fieldsValidation = [
      { name: 'name', type: 'string' },
      { name: 'uuid', type: 'string' },
      { name: 'device', type: 'string' },
      { name: 'deviceId', type: 'string' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      let user = await db.guestUser.findUnique({
        where: {
          uuid: params.uuid,
          status: 'ACTIVE',
        },
      });

      if (!user) {
        // Create User

        user = await db.guestUser.create({
          data: params,
        });

        if (params.device !== 'Web') {
          await db.playerData.create({
            data: {
              guestUserId: user.id,
              device: params.device,
            },
          });

          await db.playerWeapon.createMany({
            data: [
              {
                guestUserId: user.id,
                name: 'w01',
              },
              // {
              //   guestUserId: user.id,
              //   name: 'w02',
              // },
              // {
              //   guestUserId: user.id,
              //   name: 'w04',
              // },
            ],
          });

          const world = await db.playerWorld.create({
            data: {
              name: 'World-1',
              guestUserId: user.id,
            },
          });

          await db.playerStage.create({
            data: {
              playerWorldId: world.id,
              name: 'Stage-1-1',
            },
          });
        }
      } else {
        // Update User
        const userUpdated = await db.guestUser.update({
          where: {
            uuid: params.uuid,
          },
          data: {
            device: params.device,
            deviceId: params.deviceId,
          },
        });

        await db.playerData.updateMany({
          where: {
            userId: userUpdated.id,
          },
          data: {
            device: params.device,
          },
        });
      }

      if (user) {
        _res['success'] = true;
        _res['message'] = 'User created';
        _res['data'] = {
          accessToken: generateAccessToken(params),
          refreshToken: generateRefreshToken(params),
        };

        return NextResponse.json(_res, { status: 201 });
      } else {
        _res['message'] = MSG_ERROR_500;

        return NextResponse.json(_res, { status: 201 });
      }

      // const res = await db.guestUser.upsert({
      //   where: {
      //     uuid: params.uuid,
      //   },
      //   update: {
      //     ...params,
      //   },
      //   create: {
      //     ...params,
      //   },
      // });
      // if (res) {
      //   _res['message'] = 'User created';
      //   _res['data'] = {
      //     accessToken: generateAccessToken(params),
      //     refreshToken: generateRefreshToken(params),
      //   };
      //   return NextResponse.json(_res, { status: 201 });
      // } else {
      //   _res['message'] = MSG_ERROR_500;
      //   return NextResponse.json(_res, { status: 201 });
      // }
    } else {
      _res['message'] = validation.message;

      return NextResponse.json(_res, { status: 201 });
    }
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
