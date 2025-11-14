'use client';

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import Link from "next/link";

// Step schemas
const fullSchema = z.object({
  name: z.string().min(1, "Name required"),
  email: z.string().email("Invalid email"),
  position: z.string().min(5, "position required"),
  injury: z.string().min(3, "injusru required"),
});

type FormData = z.infer<typeof fullSchema>;

export default function Wizard() {
  const [step, setStep] = useState(0);

  console.log('object length', Object.keys(fullSchema.shape).length)

  const form = useForm<FormData>({
    resolver: zodResolver(fullSchema),
    defaultValues: {
      name: "",
      email: "",
      position: "",
      injury: ""
    },
    mode: "onTouched",
  });

  const onNext = async () => {
    const stepFields = ["name", "email", "position", "injury"]; // order matters!
    const valid = await form.trigger(stepFields[step] as keyof FormData);
    if (valid) setStep((s) => s + 1);
  };

  const onBack = () => setStep((s) => s - 1);

  const onSubmit = (data: any) => {
    console.log("Final data:", data);
    // Handle submit logic (e.g., send to API)
  };

  return (
    <div className="flex flex-col items-center">
      <Link href="/" className="text-red-500 text-lg">Go Back </Link>
      <p className="m-10 text-4xl text-green-600">shadcn + zod Wizard + react hook form</p>
      <Card className="p-6 w-full max-w-md mx-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {step === 0 && (
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {step === 1 && (
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="your@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {step === 2 && (
              <FormField
                control={form.control}
                name="position"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Position</FormLabel>
                    <FormControl>
                      <Input placeholder="your position" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {step === 3 && (
              <FormField
                control={form.control}
                name="injury"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Injury</FormLabel>
                    <FormControl>
                      <Input placeholder="your injury" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <div className="flex justify-between">
              {step > 0 && (
                <Button type="button" variant="outline" onClick={onBack}>
                  Back
                </Button>
              )}
              {step < Object.keys(fullSchema.shape).length - 1 ? (
                <Button type="button" onClick={onNext}>
                  Next
                </Button>
              ) : (
                <Button type="submit">Submit</Button>
              )}
            </div>
          </form>
        </Form>
      </Card>
      <p className="m-10 text-2xl text-green-600">A less sophisticated version compare to W3, but should still be working?</p>
    </div>
  );
}
