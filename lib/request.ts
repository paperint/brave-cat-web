"use server";

import { MSG_ERROR_401 } from "@/constant/message";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const NEXTAUTH_SESSION_TOKEN = process.env.NEXTAUTH_SESSION_TOKEN ?? "";

export const request = async (url: string, data?: any) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(NEXTAUTH_SESSION_TOKEN)?.value;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token ?? ""}`,
      },
      body: data ? JSON.stringify(data) : null,
    });

    // return res.json();

    // const { status } = res;

    // if (status === 401 || status === 403) {
    // }

    // if (res?.ok) {
    //   return res.json();
    // } else {
    //   console.log('res: ', res);

    //   return res;
    // }

    const { status } = res;

    if (res?.ok) {
      return res.json();
    } else {
      if (status === 401 || status === 403) {
        // redirect('/login');
        throw new Error(MSG_ERROR_401);
      }

      return res;
    }
  } catch (error) {
    console.error("catch error: ", error);
    redirect("/login");
  }
};

//  // return res.json();

//  const { status } = res;

//  if (res?.ok) {
//    return res.json();
//  } else {
//    console.log('status: ', status);

//    if (status === 401 || status === 403) {
//      redirect('/login');
//    }

//    return res;
//  }
