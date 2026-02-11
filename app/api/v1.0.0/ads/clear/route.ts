import { MSG_ERROR_401 } from "@/constant/message";
import {
  generateResponse,
  handleExaption,
  validateFields,
} from "@/lib/api-utils";
import { verifyAdmin } from "@/lib/token-verification";
import { NextRequest, NextResponse } from "next/server";

// const s3 = new S3Client({
//   region: "ap-southeast-1",
//   credentials: {
//     accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
//     secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
//   },
// });

// const Bucket = process.env.AWS_BUCKET_NAME!;

export async function POST(req: NextRequest) {
  let _res = generateResponse();
  _res["success"] = false;

  const admin = await verifyAdmin(req);

  if (!admin) {
    _res["message"] = MSG_ERROR_401;
    return NextResponse.json(_res, { status: 401 });
  }

  try {
    const params = await req.json();
    const fieldsValidation = [{ name: "name", type: "string" }];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      //   const command = new DeleteObjectCommand({
      //     Bucket,
      //     Key: params.name,
      //   });

      // await s3.send(command);

      _res["success"] = true;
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
