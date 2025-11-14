"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { typeboxResolver } from "@hookform/resolvers/typebox";
import { Button } from "@/components/ui/button";
import { Step1 } from "./Step1";
import { Step2 } from "./Step2";
import { Type } from "@sinclair/typebox";



// 1️⃣ Full combined schema
const fullSchema = Type.Object({
  name: Type.String({ minLength: 1 }),
  email: Type.String({minLength: 10 }),
});

// 2️⃣ Field names for each step
const stepFields: Array<("name" | "email")[]> = [["name"], ["email"]];

export function WizardForm() {
  const [step, setStep] = useState(0);

  // 3️⃣ useForm with fullSchema
  const form = useForm({
    resolver: typeboxResolver(fullSchema),
    mode: "onTouched",
  });

  const { register, handleSubmit, trigger, formState } = form;

  useEffect(() => {
   console.log("errors", formState.errors);
 }, [formState]);

  // 4️⃣ Validate only current step fields
  const onNext = async () => {
      const fields = stepFields[step];

      if (!fields) {
         console.error("No fields for step", step);
         return;
      }

      const valid = await trigger(fields);
      if (valid) setStep((s) => s + 1);
  };

  const onBack = () => setStep((s) => s - 1);

  const onSubmit = async (data: any) => {
    console.log("Submitted full data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className={step === 0 ? "" : "hidden"}>
         <Step1 register={register} />
      </div>
      <div className={step === 1 ? "" : "hidden"}>
         <Step2 register={register} />
      </div>

      <div className="flex justify-between">
        {step > 0 && (
          <Button type="button" variant="outline" onClick={onBack}>
            Back
          </Button>
        )}
        {step < stepFields.length - 1 ? (
          <Button type="button" onClick={onNext}>
            Next
          </Button>
        ) : (
          <Button type="submit">Submit</Button>
        )}
      </div>
    </form>
  );
}
