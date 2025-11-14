// app/wizard/page.tsx
"use client";

import { useState, createContext, useContext } from "react";
import { useForm, FormProvider, UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormField,
  FormLabel,
  FormControl,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { ReactNode } from "react";
import Link from "next/link";

interface WizardProviderProps {
  children: ReactNode;
}

type WizardStepProps = {
   stepIndex: number;
   children: ReactNode;
 };

type WizardFormValues = {
   name: string;
   email: string;
   age: number;
 };
 
 type WizardContextType = {
   step: number;
   setStep: React.Dispatch<React.SetStateAction<number>>;
   methods: UseFormReturn<WizardFormValues>;
 };

 type WizardData = {
   name: string,
   email: string,
   age: number
 }

// Step schemas
const fullSchema = z.object({
   name: z.string().min(1, "Name is required"),
   email: z.string().email("Invalid email"),
   age: z.coerce.number().min(18, "Must be 18+"),
 });

// Wizard Context
const WizardContext = createContext<WizardContextType | undefined>(undefined);

function WizardProvider({ children }: WizardProviderProps) {
  const [step, setStep] = useState(0);
  const methods = useForm({
    resolver: zodResolver(fullSchema),
    defaultValues: { name: "", email: "", age: undefined },
    mode: "onTouched"
  });

  return (
    <WizardContext.Provider value={{ step, setStep, methods }}>
      <FormProvider {...methods}>{children}</FormProvider>
    </WizardContext.Provider>
  );
}

function useWizard() {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error("useWizard must be used within WizardProvider");
  return ctx;
}

function WizardStep({stepIndex, children}: WizardStepProps) {
  const { step } = useWizard();
  return step === stepIndex ? <>{children}</> : null;
}

function Step1() {
  const { methods, setStep } = useWizard();
  return (
    <Form {...methods}>
      <FormField
        control={methods.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Name</FormLabel>
            <FormControl><Input {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="mt-4 flex justify-end">
        <Button onClick={async () => {
          const valid = await methods.trigger(["name"]);
          if (valid) setStep(1);
        }}>Next</Button>
      </div>
    </Form>
  );
}

function Step2() {
  const { methods, setStep } = useWizard();
  return (
    <Form {...methods}>
      <FormField
        control={methods.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl><Input {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="mt-4 flex justify-between">
        <Button variant="outline" onClick={() => setStep(0)}>Back</Button>
        <Button onClick={async () => {
          const valid = await methods.trigger(["email"]);
          if (valid) setStep(2);
        }}>Next</Button>
      </div>
    </Form>
  );
}

function Step3() {
  const { methods, setStep } = useWizard();
  const onSubmit = (data: WizardData) => console.log("Final Submit", data);

  return (
    <Form {...methods}>
      <FormField
        control={methods.control}
        name="age"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Age</FormLabel>
            <FormControl><Input type="number" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="mt-4 flex justify-between">
        <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
        <Button type="button" onClick={methods.handleSubmit(onSubmit)}>Submit</Button>
      </div>
    </Form>
  );
}

export default function WizardPage() {
  return (
   <div className="flex flex-col items-center">
    <Link href="/" className="text-red-500 text-lg">Go Back </Link>
    <p className="m-10 text-4xl text-sky-500">shadcn + zod Wizard + RHF</p>
    <p>Uses Shadcn, React Hook Form, Zod and Tailwind</p>
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-xl shadow-xl">
      <WizardProvider>
        <WizardStep stepIndex={0}><Step1 /></WizardStep>
        <WizardStep stepIndex={1}><Step2 /></WizardStep>
        <WizardStep stepIndex={2}><Step3 /></WizardStep>
      </WizardProvider>
    </div>
    <p className="m-10 text-2xl text-sky-500">This version is working. However, it is currently sending a TS object, NOT json. Apparently, a one liner can reformat it.</p>
    <p className="text-white text-4xl">Key Features</p>
    <p className="text-white m-10">
      TypeScript-first: Zod is designed specifically for TypeScript, excelling at static type inference from schemas.<br></br>
      Intuitive syntax: It uses a concise and chainable API for defining schemas.<br></br>
      Automatic type inference: Zod infers TypeScript types automatically from the schema, ensuring type safety.<br></br>
      Built-in validation: It provides built-in methods for validating data.<br></br>
      Asynchronous validation: Zod supports async validation, allowing you to validate against asynchronous data sources or perform operations like checking database entries. <br></br>
    </p>
   </div>
  );
}


