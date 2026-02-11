import {
  generateResponse,
  handleExaption,
  validateFields,
} from "@/lib/api-utils";
import { NextRequest, NextResponse } from "next/server";

// const s3 = new S3Client({
//   region: "ap-southeast-1",
//   credentials: {
//     accessKeyId: process.env.AWS_ACCESS_KEY_ID as string,
//     secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY as string,
//   },
// });

export async function POST(req: NextRequest) {
  let _res = generateResponse();
  _res["success"] = false;

  try {
    const params = await req.json();
    const fieldsValidation = [{ name: "name", type: "string" }];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      // const command = new GetObjectCommand({
      //   Bucket: process.env.AWS_BUCKET_NAME!,
      //   Key: params.name,
      // });

      // const url = await getSignedUrl(s3, command);
      _res["success"] = true;
      // _res["data"] = url;

      return NextResponse.json(_res);
    } else {
      _res["success"] = false;
      _res["message"] = validation.message;

      return NextResponse.json(_res, { status: 201 });
    }
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
