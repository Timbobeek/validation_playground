"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { object, string, number, pipe, minLength, email, BaseSchema } from "valibot";
import { Input } from "@/components/ui/input"; // Adjust import paths for your setup
import { Button } from "@/components/ui/button";
import Link from "next/link";

//
// Step-specific schemas validating only their own fields
//
const stepSchemas = [
  object({
    name: pipe(string(), minLength(1, "Name is required")),
  }),
  object({
    email: pipe(string(), email("Invalid email")),
  }),
  object({
    age: number("Age must be a number"),
  }),
] as const;

//
// Full form data type combining all steps
//
type WizardData = {
  name: string;
  email: string;
  age: number;
};

export default function WizardForm() {
  const [step, setStep] = useState(0);

  const currentSchema = stepSchemas[step] as BaseSchema<any, any, any>;

  const {
   register,
   handleSubmit,
   trigger,
   getValues,
   formState: { errors },
 } = useForm<WizardData>({
   resolver: valibotResolver(currentSchema),
   mode: "onTouched",
 });

  // Go to next step only if current step fields are valid
  const onNext = async () => {
    const valid = await trigger();
    if (valid) setStep((s) => s + 1);
  };

  const onBack = () => setStep((s) => s - 1);

  // Submit full data on final step
  const onSubmit = (data: WizardData) => {
    console.log("Submitted data:", data);
  };

  return (
    <div className="flex flex-col justify-center items-center">
      <Link href="/" className="text-red-500 text-lg">Go Back </Link>
      <p className="text-4xl m-10 text-lime-300">Valibot validation Wizard</p>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto space-y-6">
        {step === 0 && (
          <div>
            <label className="block mb-1">Name</label>
            <Input placeholder="Name" {...register("name")} />
            {errors.name && <p className="text-red-600 mt-1">{errors.name.message}</p>}
          </div>
        )}

        {step === 1 && (
          <div>
            <label className="block mb-1">Email</label>
            <Input placeholder="Email" {...register("email")} />
            {errors.email && <p className="text-red-600 mt-1">{errors.email.message}</p>}
          </div>
        )}

        {step === 2 && (
          <div>
            <label className="block mb-1">Age</label>
            <Input type="number" placeholder="Age" {...register("age", { valueAsNumber: true })} />
            {errors.age && <p className="text-red-600 mt-1">{errors.age.message}</p>}
          </div>
        )}

        <div className="flex justify-between">
          {step > 0 && (
            <Button type="button" variant="outline" onClick={onBack}>
              Back
            </Button>
          )}

          {step < stepSchemas.length - 1 ? (
            <Button type="button" onClick={onNext}>
              Next
            </Button>
          ) : (
            <Button type="submit">Submit</Button>
          )}
        </div>
      </form>
      <p className="text-2xl m-10 text-lime-300"> 
          Working version, submit works
      </p>
      <p className="text-white text-4xl">Key Features</p>
      <p className="text-white m-10">
      Performance: Valibot is known for its focus on performance, being lightweight and fast. <br></br>
      Flexible API: It offers a flexible and powerful API for data validation and transformation. <br></br>
      Inferred types: Similar to Zod, Valibot can also infer types from schemas for compile-time and runtime validation. <br></br>
      </p>
    </div>
  );
}



