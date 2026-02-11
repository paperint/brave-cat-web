import { type ClassValue, clsx } from 'clsx';
import CryptoJS from 'crypto-js';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// export const isValidResponse = (res) => {
//   if (res?.success) {
//   }

//   return res;
// };

export function generateShortObjectId() {
  const timestamp = Math.floor(Date.now() / 1000);
  const machineId = Math.floor(Math.random() * 0x10000); // 256^2
  const counter = Math.floor(Math.random() * 0x10000); // 256^2

  const hexString =
    timestamp.toString(16).slice(-4) + // ใช้เฉพาะ 4 หลักสุดท้าย
    machineId.toString(16).padStart(4, '0') +
    counter.toString(16).padStart(4, '0');

  return hexString.toUpperCase().substring(0, 8);
}

export function encryptAes(plaintext: any, secret: string) {
  const text = CryptoJS.enc.Utf8.parse(plaintext);
  const key = CryptoJS.enc.Base64.parse(secret);
  const ivConfig = '0YbqIwmgahEdhfc8';
  const iv = CryptoJS.enc.Utf8.parse(ivConfig);

  const cipherText = CryptoJS.AES.encrypt(text, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
  });

  return {
    iv: iv.toString(),
    cipherText: cipherText.toString(),
  };
}

export function decryptAes(cipherText: string, secret: string) {
  const ivConfig = '0YbqIwmgahEdhfc8';
  const iv = CryptoJS.enc.Utf8.parse(ivConfig);
  const key = CryptoJS.enc.Base64.parse(secret);
  const cipherParams = CryptoJS.lib.CipherParams.create({
    ciphertext: CryptoJS.enc.Base64.parse(cipherText),
  });

  const decrypted = CryptoJS.AES.decrypt(cipherParams, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
  });

  const decryptedStr = decrypted.toString(CryptoJS.enc.Utf8);

  try {
    return JSON.parse(decryptedStr);
  } catch (e) {
    return decryptedStr;
  }
}
