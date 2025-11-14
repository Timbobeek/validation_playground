'use client';

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";

const steps = ["Step 1", "Step 2", "Confirm"];

const wizard = () => {
   const [step, setStep] = useState(0);


   return (
      <div className="flex flex-col items-center justify-center">
         <Link href="/" className="text-red-500 text-lg">Go Back </Link>
         <h1 className='text-5xl text-yellow-300 m-10'>Wizard with no validation/input</h1>

         <Card className="p-6 w-full max-w-lg">
      <h2 className="text-xl font-semibold mb-4">{steps[step]}</h2>

      {/* Step content */}
      {step === 0 && <div>Step 1 content</div>}
      {step === 1 && <div>Step 2 content</div>}
      {step === 2 && <div>Confirmation</div>}

      <div className="flex justify-between mt-6">
        <Button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
        >
          Back
        </Button>
        <Button
          onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
        >
          {step === steps.length - 1 ? "Submit" : "Next"}
        </Button>
      </div>
    </Card>

      </div>
   )
}

export default wizard;