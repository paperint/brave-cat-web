import { MSG_ERROR_401 } from "@/constant/message";
import { generateResponse, handleExaption } from "@/lib/api-utils";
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

// async function uploadFileToS3(fileBuffer: Buffer, contentType: string) {
//   const generateId = generateShortObjectId();
//   const name = `ad-${generateId}`.toLowerCase();

//   const params = {
//     Bucket,
//     Key: name,
//     Body: fileBuffer,
//     ContentType: contentType,
//   };

//   const command = new PutObjectCommand(params);
//   await s3.send(command);
//   return name;
// }
export async function POST(req: NextRequest) {
  try {
    const _res = generateResponse();
    _res["success"] = false;

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res["message"] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    // const formData = await req.formData();

    // const file = formData.get("file") as File | null;

    // if (!file) {
    //   _res["message"] = "File not found.";
    //   return NextResponse.json(_res, { status: 201 });
    // }

    // const arrayBuffer = await file.arrayBuffer();

    // const buffer = Buffer.from(arrayBuffer);

    // const fileName = await uploadFileToS3(buffer, file.type);

    _res["success"] = true;
    // _res["data"] = { url: fileName, name: fileName };

    return NextResponse.json(_res);
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
