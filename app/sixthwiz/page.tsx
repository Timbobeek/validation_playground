"use client";

import { useState } from "react";
import { stepSchemas, ajv } from "./schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";


type FormData = {
  name?: string;
  email?: string;
};

export default function Wizard() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({});
  const [errors, setErrors] = useState<string | null>(null);

  const validateStep = (data: any) => {
    const validate = ajv.compile(stepSchemas[step]);
    const valid = validate(data);
    if (!valid) {
      const message = validate.errors?.map(e => `${e.instancePath || "field"} ${e.message}`).join(", ");
      setErrors(message || "Validation error");
      return false;
    }
    setErrors(null);
    return true;
  };

  const onNext = () => {
    const currentData = step === 0 ? { name: formData.name } : { email: formData.email };
    if (!validateStep(currentData)) return;

    if (step < stepSchemas.length - 1) {
      setStep(step + 1);
    } else {
      alert("Form submitted successfully: " + JSON.stringify(formData));
    }
  };

  const onBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
   <div className="flex flex-col items-center justify-center py-10">
    <Link href="/" className="text-red-500 text-lg">Go Back </Link>
    <p className="text-4xl m-10 text-fuchsia-500"> AJV validation Wizard </p>
    <div className="max-w-md mx-auto p-6 space-y-6">
      {step === 0 && (
        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={formData.name || ""}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your name"
          />
        </div>
      )}

      {step === 1 && (
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email || ""}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Your email"
          />
        </div>
      )}

      {errors && <p className="text-red-600">{errors}</p>}

      <div className="flex justify-between">
        {step > 0 && (
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
        )}

        <Button onClick={onNext}>{step < stepSchemas.length - 1 ? "Next" : "Submit"}</Button>
      </div>
    </div>
    <p className="text-2xl m-10 text-fuchsia-500"> Submit works, on submit a browser alert message pops up
    </p>
    <p className="text-white text-4xl">Key Features</p>
      <p className="text-white m-10">
         JSON Schema validation: AJV is a popular and fast JSON Schema validator.<br></br>
         Rich API: It has a comprehensive API widely used in various applications.<br></br>
         TypeScript support: AJV provides utility types to work with JSON Schema and JTD (JSON Type Definition) in TypeScript, simplifying schema creation and offering type-safe error handling.<br></br> 
      </p>
   </div>
  );
}
