'use client'

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Label from "@/components/ui/label";

export default function Home() {
  return (
    <div className="font-sans flex flex-col items-center place-content-center h-screen justify-items-center p-8 pb-20 gap-16 sm:p-20">
      <div className="flex align-middle flex-col gap-6 bg-card text-card-foreground rounded-xl border border-gray-400 p-10 shadow-xl mb-20">
        <form method="post">
          <Label id="username" placeholder="Username" />
          <Input id="username" type="text" />
          <Label id="password" placeholder="Password" />
          <Input id="password" type="password" />
          <Button type="submit" text="Login" />
        </form>
      </div>
    </div>
  );
}
