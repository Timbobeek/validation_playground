// components/Step2.tsx
"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Step2({ register }: any) {
  return (
    <div>
      <Label htmlFor="email">Email</Label>
      <Input id="email" {...register("email")} />
    </div>
  );
}