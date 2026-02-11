"use client";

import { signIn } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { z } from "zod";

import LoginForm from "@/app/auth/login/components/login-form";
import { toast } from "@/components/ui/use-toast";
import { getEvent } from "@/lib/event";

export default function SignIn() {
  const router = useRouter();

  const event = getEvent();

  const formSchema = z.object({
    type: z.string().min(4, {
      message: "Please input user type.",
    }),
    email: z.string().min(4, {
      message: "Email must be at least 4 characters.",
    }),
    password: z.string().min(8, {
      message: "Password must be at least 8 characters.",
    }),
  });

  const handleSubmit = async (values: z.infer<typeof formSchema>) => {
    const { email, password, type } = values;

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
        type,
      });

      if (result?.error) {
        toast({
          variant: "destructive",
          title: result.error,
        });
      } else {
        toast({
          title: "Successfully logged in",
        });

        router.push("/admin/dashboard");
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <Image
        src={
          event === "common"
            ? "/themes/common/bc-icon.png"
            : "/themes/lazyyycat/bc-icon.png"
        }
        width={200}
        height={200}
        className="rounded-full"
        alt="logo"
      />
      <h1 className="text-xl font-bold">Login Page</h1>
      <LoginForm onSubmit={handleSubmit} formSchema={formSchema} />
    </div>
  );
}
