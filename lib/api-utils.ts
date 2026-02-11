import { MSG_ERROR_500 } from '@/constant/message';

export function validateFields(
  params: any,
  fields: { name: string; type: any; length?: number; maxLength?: number; minLength?: number }[]
) {
  let isValid = true;
  let msg = '';

  for (const field of fields) {
    if (params[field?.name] === false || params[field?.name] === 0 || params[field?.name]) {
      if (typeof params[field?.name] !== field.type) {
        isValid = false;
        msg = 'Please check data type.';
        break;
      }

      if (field?.length && params[field.name].length !== field?.length) {
        isValid = false;
        msg = 'Please check data length.';
        break;
      }

      if (field?.maxLength && params[field.name].length > field?.maxLength) {
        isValid = false;
        msg = 'Please check data length.';
        break;
      }

      if (field?.minLength && params[field.name].length < field?.minLength) {
        isValid = false;
        msg = 'Please check data length.';
        break;
      }
    } else {
      isValid = false;
      msg = 'Please input required field.';
      break;
    }
  }

  return { success: isValid, message: msg };
}

export function generateResponse() {
  const _res = {
    success: false,
    message: '',
    data: {},
  };

  return _res;
}
export function generateResponseWithPagination() {
  const _res = {
    success: false,
    message: '',
    data: {},
    pagination: {
      page: 1,
      perPage: 10,
      total: 0,
      totalPages: 0,
    },
  };

  return _res;
}

export function handleExaption(error: any) {
  console.log('error: ', error);

  const _res = {
    success: false,
    message: '',
    data: {},
    error: {},
  };

  // _res['error'] = error;
  _res['error'] = MSG_ERROR_500;

  // console.log('_res: ', _res);

  // if (error?.code === 'P2002') {
  //   _res['message'] = `Already exists!`;
  //   // return NextResponse.json(_res, { status: 201 });
  //   return _res;
  // }

  // if (error?.code === 'P2023') {
  //   _res['message'] = `Client request error!`;
  //   // return NextResponse.json(_res, { status: 201 });

  //   return _res;
  // }

  // if (error?.code === 'P2025') {
  //   _res['message'] = 'Record to update not found.';
  //   // return NextResponse.json(_res, { status: 201 });

  //   return _res;
  // }

  // _res['message'] = MSG_ERROR_500;
  // // return NextResponse.json(_res, { status: 500 });
  return _res;
}
