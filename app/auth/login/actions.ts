'use server';

import { signIn } from 'next-auth/react';

export async function signInWithCredential({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  //   try {
  const result = await signIn('credentials', {
    redirect: false,
    email,
    password,
  });

  return result;
  //   } catch (error) {
  //     // console.log('error', error);
  //     return error;
  //   }
}
