// components/Step1.tsx
"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Step1({ register }: any) {
  return (
    <div>
      <Label htmlFor="name">Name</Label>
      <Input id="name" {...register("name")} />
    </div>
  );
}