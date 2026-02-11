import type { Metadata } from "next";

import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/toaster";
import Sidebar from "./components/sidebar";

export const metadata: Metadata = {
  title: "Brave Cat",
  description: "Brave Cat",
};

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="flex flex-row gap-4 px-4">
      <div className="grow-0">
        <Sidebar />
      </div>
      <div className="grow-0">
        <Separator orientation="vertical" className="sticky top-0 h-screen" />
      </div>

      <div className="grow-1 mt-4 w-full">
        <main>{children}</main>
        <Toaster />
      </div>
    </section>
  );
}
